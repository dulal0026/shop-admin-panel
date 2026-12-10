import { Sprout } from "lucide-react";

import ProductCard from "./ProductCard";

import type {
  Product,
  ProductActionHandlers,
  ProductSelectionHandlers,
} from "@/types/product";


interface ProductGridProps
  extends ProductActionHandlers, ProductSelectionHandlers {
  products: Product[];
  selectionDisabled?: boolean;
}

export default function ProductGrid({
  products,
  selectionDisabled,
  selectedIds,
  onSelectProduct,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div
        className="
          rounded-card border border-dashed
          border-border bg-card
          p-12 text-center
        "
      >
        <Sprout
          aria-hidden="true"
          className="
            mx-auto size-12
            text-muted-foreground
          "
        />

        <h3 className="mt-4 font-semibold">
          No products found
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          Add a product to get started.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2
        xl:grid-cols-3
        2xl:grid-cols-4
      "
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isSelected={selectedIds.has(product.id)}
          selectionDisabled={selectionDisabled}
          onSelectProduct={onSelectProduct}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}
