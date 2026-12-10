
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type {
  Product,
  ProductFormData,
} from "@/types/product";


interface ProductContextValue {
  products: Product[];

  addProduct: (data: ProductFormData) => Product;

  updateProduct: (
    id: number,
    data: ProductFormData
  ) => void;

  deleteProduct: (id: number) => void;

  toggleProductStatus: (id: number) => void;

  duplicateProduct: (product: Product) => void;
}

const ProductContext =
  createContext<ProductContextValue | null>(null);

interface ProductProviderProps {
  children: ReactNode;
  initialProducts: Product[];
}

export function ProductProvider({
  children,
  initialProducts,
}: ProductProviderProps) {
  const [products, setProducts] =
    useState<Product[]>(initialProducts);

  const [nextId, setNextId] = useState(
    () => Math.max(
      0,
      ...initialProducts.map((product) => product.id)
    ) + 1
  );

  function addProduct(
    data: ProductFormData
  ): Product {
    const normalizedSku =
      data.sku.trim().toUpperCase();

    const skuExists = products.some(
      (product) =>
        product.sku.toUpperCase() === normalizedSku
    );

    if (skuExists) {
      throw new Error("This SKU already exists.");
    }

    const now = new Date().toISOString();

    const newProduct: Product = {
      ...data,
      sku: normalizedSku,
      id: nextId,
      createdAt: now,
      updatedAt: now,
    };

    setNextId((previous) => previous + 1);

    setProducts((previous) => [
      ...previous,
      newProduct,
    ]);

    return newProduct;
  }

  function updateProduct(
    id: number,
    data: ProductFormData
  ) {
    const existingProduct = products.find(
      (product) => product.id === id
    );

    if (!existingProduct) {
      throw new Error("Product not found.");
    }

    const normalizedSku =
      data.sku.trim().toUpperCase();

    const skuExists = products.some(
      (product) =>
        product.id !== id &&
        product.sku.trim().toUpperCase() === normalizedSku
    );

    if (skuExists) {
      throw new Error("This SKU already exists.");
    }

    const now = new Date().toISOString();

    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? {
            ...product,
            ...data,
            sku: normalizedSku,
            id: product.id,
            createdAt: product.createdAt,
            updatedAt: now,
          }
          : product
      )
    );
  }

  function deleteProduct(id: number) {
    setProducts((previous) =>
      previous.filter(
        (product) => product.id !== id
      )
    );
  }

  function toggleProductStatus(id: number) {
    const now = new Date().toISOString();

    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? {
            ...product,
            status:
              product.status === "active"
                ? "inactive"
                : "active",
            updatedAt: now,
          }
          : product
      )
    );
  }

  function duplicateProduct(product: Product) {
    let suffix = nextId;

    let sku = `${product.sku}-COPY-${suffix}`;

    while (
      products.some(
        (item) =>
          item.sku.toUpperCase() === sku.toUpperCase()
      )
    ) {
      suffix++;
      sku = `${product.sku}-COPY-${suffix}`;
    }

    addProduct({
      ...product,
      sku,
      name: `${product.name} (Copy)`,
      status: "inactive",
      stock: 0,
    });
  }

return (
  <ProductContext.Provider
    value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductStatus,
      duplicateProduct,
    }}
  >
    {children}
  </ProductContext.Provider>
);
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider."
    );
  }

  return context;
}
