import { Sprout } from "lucide-react";

import ProductCard from "./ProductCard";

import type {
  Product,
  ProductActionHandlers,
} from "@/types/product";


interface ProductGridProps
  extends ProductActionHandlers {
  products: Product[];
}

export default function ProductGrid({
  products,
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
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}
