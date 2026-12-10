
"use client";

import { useState } from "react";

import Link from "next/link";
import { Plus, RotateCcw } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ConfirmDialog from
  "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";

import { ProductCatalogLoading, ProductStorageWarning } from "./ProductCatalogFeedback";
import ProductStats from "./ProductStats";
import ProductTable from "./ProductTable";
import ProductGrid from "./ProductGrid";
import ProductViewToggle from "./ProductViewToggle";
import { useProducts } from "@/context/ProductContext";
import { useToast } from "@/context/ToastContext";
import type {
  Product,
  ProductViewMode,
} from "@/types/product";


export default function ProductsView() {

  const {
    products,
    isReady,
    storageError,
    deleteProduct,
    toggleProductStatus,
    duplicateProduct,
    resetProducts,
  } = useProducts();
  const { showToast } = useToast();
  const [viewMode, setViewMode] = useState<ProductViewMode>("list");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResetOpen, setIsResetOpen] = useState(false);

  function runCatalogAction(action: () => void) {
    try {
      action();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to change the catalog.", "error");
    }
  }

  if (!isReady) {
    return (
      <div className="space-y-6">
        <PageHeader title="Products" description="Manage your product catalog." />
        <ProductCatalogLoading />
      </div>
    );
  }

  const productActions = {
    onDelete: setSelectedProduct,
    onToggleStatus: (product: Product) => runCatalogAction(() => toggleProductStatus(product.id)),
    onDuplicate: (product: Product) => runCatalogAction(() => duplicateProduct(product)),
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
        actions={
          <>
            <Button variant="outline" onClick={() => setIsResetOpen(true)}>
              <RotateCcw aria-hidden="true" className="size-4" />
              Reset Catalog
            </Button>
            <Link
              href="/admin/products/create"
              className="
                inline-flex h-control items-center justify-center gap-2
                rounded-button bg-primary px-4 text-sm font-medium text-primary-foreground
                motion-safe:transition-colors hover:bg-primary-hover
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring
              "
            >
              <Plus aria-hidden="true" className="size-5" />
              Add Product
            </Link>
          </>
        }
      />

      <ProductStorageWarning error={storageError} />

      {/* Product Statistics */}

      <ProductStats products={products} />

      {/* Product Toolbar */}

      <div
        className="
          flex flex-col gap-3
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        <div>
          <h2 className="text-lg font-semibold">
            Product Catalog
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} products
          </p>
        </div>

        <div className="self-start sm:self-auto">
          <ProductViewToggle
            value={viewMode}
            onChange={setViewMode}
          />
        </div>
      </div>

      {/* Product Grid or Table */}

      {viewMode === "grid" ? (
        <ProductGrid products={products} {...productActions} />
      ) : (
        <ProductTable products={products} {...productActions} />
      )}

      {/* Delete Confirmation */}

      <ConfirmDialog
        isOpen={selectedProduct !== null}
        title="Delete Product?"
        description={
          `Are you sure you want to delete ` +
          `${selectedProduct?.name ?? "this product"}? ` +
          `This action cannot be undone.`
        }
        warning={
          selectedProduct && selectedProduct.stock > 0
            ? `This product currently has ${selectedProduct.stock} units in stock.`
            : undefined
        }
        confirmLabel="Delete Product"
        cancelLabel="Cancel"
        onConfirm={() => {
          if (selectedProduct) {
            runCatalogAction(() => deleteProduct(selectedProduct.id));
            setSelectedProduct(null);
          }
        }}
        onCancel={() => setSelectedProduct(null)}
      />

      <ConfirmDialog
        isOpen={isResetOpen}
        title="Reset Product Catalog?"
        description="Resetting replaces your current catalog and all locally saved product data with the original sample products. This action cannot be undone."
        confirmLabel="Reset Catalog"
        onConfirm={() => {
          runCatalogAction(resetProducts);
          setIsResetOpen(false);
        }}
        onCancel={() => setIsResetOpen(false)}
      />
    </div>
  );
}
