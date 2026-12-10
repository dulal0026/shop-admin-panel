"use client";

import { useState } from "react";

import Link from "next/link";

import { Plus } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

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
  products,
}: ProductsViewProps) {
  const [viewMode, setViewMode] =
    useState<ProductViewMode>("list");

  return (
    <div className="space-y-6">
      {/* Page Header */}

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

      {/* Selected Product Layout */}

      {viewMode === "grid" ? (
        <ProductGrid products={products} />
      ) : (
        <ProductTable products={products} />
      )}
    </div>
  );
}