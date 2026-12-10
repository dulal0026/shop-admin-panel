
"use client";

import { useState } from "react";

import Link from "next/link";
import { Plus, CheckCircle2, X } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ConfirmDialog from
  "@/components/ui/ConfirmDialog";

import ProductStats from "./ProductStats";
import ProductTable from "./ProductTable";
import ProductGrid from "./ProductGrid";
import ProductViewToggle from "./ProductViewToggle";

import type {
  Product,
  ProductViewMode,
} from "@/types/product";

interface ProductsViewProps {
  products: Product[];
}

export default function ProductsView({
  products: initialProducts,
}: ProductsViewProps) {
  const [products, setProducts] =
    useState<Product[]>(initialProducts);

  const [viewMode, setViewMode] =
    useState<ProductViewMode>("list");

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [message, setMessage] =
    useState<string | null>(null);

  // Open delete confirmation

  function handleDeleteRequest(product: Product) {
    setSelectedProduct(product);
  }

  // Confirm product deletion

  function handleConfirmDelete() {
    if (!selectedProduct) return;

    setProducts((previousProducts) =>
      previousProducts.filter(
        (product) =>
          product.id !== selectedProduct.id
      )
    );

    setMessage(
      `${selectedProduct.name} deleted successfully.`
    );

    setSelectedProduct(null);
  }

  // Cancel product deletion

  function handleCancelDelete() {
    setSelectedProduct(null);
  }

  // Activate or deactivate product

  function handleToggleStatus(product: Product) {
    const nextStatus =
      product.status === "active"
        ? "inactive"
        : "active";

    setProducts((previousProducts) =>
      previousProducts.map((item) =>
        item.id === product.id
          ? {
              ...item,
              status: nextStatus,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    setMessage(
      `${product.name} ${
        nextStatus === "active"
          ? "activated"
          : "deactivated"
      } successfully.`
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
        actions={
          <Link
            href="/admin/products/create"
            className="
              inline-flex h-control
              items-center justify-center gap-2
              rounded-button px-4
              bg-primary text-primary-foreground
              text-sm font-medium
              transition-colors
              hover:bg-primary-hover
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-ring
            "
          >
            <Plus
              aria-hidden="true"
              className="size-5"
            />

            Add Product
          </Link>
        }
      />

      {/* Success message */}

      {message && (
        <div
          role="status"
          className="
            flex items-center gap-3
            rounded-card border
            border-success/30
            bg-success/10 p-4
            text-success
            motion-safe:animate-fade-in
          "
        >
          <CheckCircle2
            aria-hidden="true"
            className="size-5 shrink-0"
          />

          <p className="flex-1 text-sm font-medium">
            {message}
          </p>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setMessage(null)}
            className="
              grid size-8 shrink-0
              cursor-pointer place-items-center
              rounded-button
              hover:bg-success/10
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >
            <X className="size-4" />
          </button>
        </div>
      )}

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
        <ProductGrid
          products={products}
          onDelete={handleDeleteRequest}
          onToggleStatus={handleToggleStatus}
        />
      ) : (
        <ProductTable
          products={products}
          onDelete={handleDeleteRequest}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* Delete Confirmation */}

      <ConfirmDialog
        isOpen={selectedProduct !== null}
        title="Delete Product?"
        description={
          `Are you sure you want to delete ` +
          `${selectedProduct?.name ?? "this product"}? ` +
          `This action cannot be undone within this session.`
        }
        warning={
          selectedProduct && selectedProduct.stock > 0
            ? `This product currently has ${selectedProduct.stock} units in stock.`
            : undefined
        }
        confirmLabel="Delete Product"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
