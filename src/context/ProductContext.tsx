"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  loadProductStorage,
  saveProductStorage,
  type ProductStorage,
} from "@/lib/product-storage";
import {
  normalizeSku,
  toProductFormValues,
  validateProduct,
} from "@/lib/product-validation";
import type { Product, ProductFormData, ProductStatus } from "@/types/product";

import { useToast } from "./ToastContext";

interface ProductContextValue {
  products: Product[];
  isReady: boolean;
  storageError: string | null;
  addProduct: (data: ProductFormData) => Product;
  updateProduct: (id: number, data: ProductFormData) => void;
  deleteProduct: (id: number) => void;
  toggleProductStatus: (id: number) => void;
  duplicateProduct: (product: Product) => void;
  bulkUpdateStatus: (ids: readonly number[], status: ProductStatus) => void;
  bulkDeleteProducts: (ids: readonly number[]) => void;
  resetProducts: () => void;
}

const ProductContext = createContext<ProductContextValue | null>(null);

function createCatalogStore(initialProducts: Product[]) {
  const initialSnapshot = {
    products: initialProducts,
    nextId: initialProducts.reduce((highest, product) => Math.max(highest, product.id), 0) + 1,
    isReady: false,
    storageError: null as string | null,
  };
  let snapshot = initialSnapshot;
  const listeners = new Set<() => void>();

  function publish(catalog: ProductStorage, storageError: string | null) {
    snapshot = { ...catalog, isReady: true, storageError };
    listeners.forEach((listener) => listener());
  }

  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initialSnapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (!snapshot.isReady) {
        const { catalog, error } = loadProductStorage();
        publish(catalog ?? initialSnapshot, error);
      }
      return () => {
        listeners.delete(listener);
      };
    },
    save(catalog: ProductStorage) {
      const error = saveProductStorage(catalog);
      publish(catalog, error);
      return error;
    },
  };
}

export function ProductProvider({
  children,
  initialProducts,
}: {
  children: ReactNode;
  initialProducts: Product[];
}) {
  const [store] = useState(() => createCatalogStore(initialProducts));
  const { products, isReady, storageError } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const { showToast } = useToast();

  function getCatalog() {
    const catalog = store.getSnapshot();
    if (!catalog.isReady) throw new Error("The product catalog is still loading.");
    return catalog;
  }

  function requireProduct(catalog: ProductStorage, id: number) {
    const product = catalog.products.find((item) => item.id === id);
    if (!product) throw new Error("Product not found.");
    return product;
  }

  function validateProductData(catalog: ProductStorage, data: ProductFormData, id?: number) {
    const errors = validateProduct(toProductFormValues(data));
    const error = Object.values(errors)[0];
    if (error) throw new Error(error);

    const sku = normalizeSku(data.sku);
    if (catalog.products.some((product) => product.id !== id && normalizeSku(product.sku) === sku)) {
      throw new Error("This SKU already exists.");
    }
    return sku;
  }

  function commit(catalog: ProductStorage, message: string) {
    const error = store.save(catalog);
    showToast(
      error ? `${message} This change is only in memory.` : message,
      error ? "warning" : "success",
    );
  }

  function insertProduct(catalog: ProductStorage, data: ProductFormData, message: string) {
    if (catalog.nextId >= Number.MAX_SAFE_INTEGER) {
      throw new Error("The product catalog has run out of available IDs.");
    }
    const sku = validateProductData(catalog, data);
    const now = new Date().toISOString();
    const product = { ...data, sku, id: catalog.nextId, createdAt: now, updatedAt: now };
    commit({ products: [...catalog.products, product], nextId: catalog.nextId + 1 }, message);
    return product;
  }

  function addProduct(data: ProductFormData) {
    return insertProduct(getCatalog(), data, `${data.name} added.`);
  }

  function updateProduct(id: number, data: ProductFormData) {
    const catalog = getCatalog();
    const existing = requireProduct(catalog, id);
    const sku = validateProductData(catalog, data, id);
    const product = {
      ...data,
      id: existing.id,
      sku,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };
    commit({
      products: catalog.products.map((item) => item.id === id ? product : item),
      nextId: catalog.nextId,
    }, `${product.name} updated.`);
  }

  function deleteProduct(id: number) {
    const catalog = getCatalog();
    const product = requireProduct(catalog, id);
    commit({
      products: catalog.products.filter((item) => item.id !== id),
      nextId: catalog.nextId,
    }, `${product.name} deleted.`);
  }

  function toggleProductStatus(id: number) {
    const catalog = getCatalog();
    const product = requireProduct(catalog, id);
    const status = product.status === "active" ? "inactive" : "active";
    const updatedAt = new Date().toISOString();
    commit({
      products: catalog.products.map((item) => item.id === id ? { ...item, status, updatedAt } : item),
      nextId: catalog.nextId,
    }, `${product.name} ${status === "active" ? "activated" : "deactivated"}.`);
  }

  function duplicateProduct(product: Product) {
    const catalog = getCatalog();
    const source = requireProduct(catalog, product.id);
    const skus = new Set(catalog.products.map((item) => normalizeSku(item.sku)));
    let sku = `${source.sku}-COPY-${catalog.nextId}`;
    while (skus.has(normalizeSku(sku))) sku += "-COPY";

    insertProduct(catalog, {
      ...source,
      sku,
      name: `${source.name} (Copy)`,
      status: "inactive",
      stock: 0,
    }, `${source.name} duplicated.`);
  }

  function bulkUpdateStatus(ids: readonly number[], status: ProductStatus) {
    const catalog = getCatalog();
    const targets = new Set(ids);
    if (targets.size === 0) return;

    const updatedAt = new Date().toISOString();
    let changedCount = 0;
    const updatedProducts = catalog.products.map((product) => {
      if (!targets.has(product.id) || product.status === status) return product;
      changedCount++;
      return { ...product, status, updatedAt };
    });

    if (changedCount === 0) {
      showToast("No products needed a status change.", "info");
      return;
    }

    const label = changedCount === 1 ? "product" : "products";
    const action = status === "active" ? "activated" : "deactivated";
    commit(
      { products: updatedProducts, nextId: catalog.nextId },
      `${changedCount} ${label} ${action}.`,
    );
  }

  function bulkDeleteProducts(ids: readonly number[]) {
    const catalog = getCatalog();
    const targets = new Set(ids);
    if (targets.size === 0) return;

    const survivingProducts = catalog.products.filter((product) => !targets.has(product.id));
    const deletedCount = catalog.products.length - survivingProducts.length;
    if (deletedCount === 0) {
      showToast("The products selected for deletion are no longer in the catalog.", "info");
      return;
    }

    const label = deletedCount === 1 ? "product" : "products";
    commit({ products: survivingProducts, nextId: catalog.nextId }, `${deletedCount} ${label} deleted.`);
  }

  function resetProducts() {
    const { nextId } = getCatalog();
    commit({
      products: initialProducts,
      nextId: Math.max(nextId, store.getServerSnapshot().nextId),
    }, "Sample catalog restored.");
  }

  return (
    <ProductContext.Provider value={{
      products,
      isReady,
      storageError,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductStatus,
      duplicateProduct,
      bulkUpdateStatus,
      bulkDeleteProducts,
      resetProducts,
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used inside ProductProvider.");
  return context;
}
