import { Card } from "@/components/ui/Card";
import Checkbox from "@/components/ui/Checkbox";

import ProductImage from "./ProductImage";
import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockBadge from "./ProductStockBadge";

import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

import ProductActions from "./ProductActions";

import type {
  Product,
  ProductActionHandlers,
  ProductSelectionHandlers,
} from "@/types/product";

interface ProductCardProps
  extends ProductActionHandlers, Pick<ProductSelectionHandlers, "onSelectProduct"> {
  product: Product;
  isSelected: boolean;
  selectionDisabled?: boolean;
}

export default function ProductCard({
  product,
  isSelected,
  selectionDisabled,
  onSelectProduct,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: ProductCardProps) {
  return (
    <Card
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden transition-shadow duration-300 hover:shadow-card-hover motion-reduce:transition-none",
        isSelected && "ring-2 ring-primary",
      )}
    >
      {/* Product Image */}

      <div className="relative">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          variant="card"
        />

        <label className="absolute top-3 left-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-button border border-border bg-card shadow-card">
          <Checkbox
            aria-label={`Select ${product.name}`}
            checked={isSelected}
            disabled={selectionDisabled}
            onChange={(event) => onSelectProduct(product.id, event.target.checked)}
          />
        </label>

        <div className="absolute top-3 right-3">
          <ProductStatusBadge
            status={product.status}
          />
        </div>
      </div>

      {/* Product Information */}

      <div className="flex flex-1 flex-col p-4">
        <p
          className="
            truncate text-xs
            text-muted-foreground
          "
        >
          {product.category}
        </p>

        <h3
          className="
            mt-1 truncate
            text-lg font-semibold
            text-foreground
          "
          title={product.name}
        >
          {product.name}
        </h3>

        <p className="mt-1 text-xs text-muted-foreground">
          SKU: {product.sku}
        </p>

        <p
          className="
            mt-3 line-clamp-2
            min-h-10 text-sm
            text-muted-foreground
          "
        >
          {product.description}
        </p>

        {/* Price and Inventory */}

        <div className="mt-auto pt-4">
          <p
            className="
              text-xl font-bold
              text-primary tabular-nums
            "
          >
            {formatCurrency(product.price)}
          </p>

          <div
            className="
              mt-3 flex flex-wrap
              items-center justify-between gap-2
            "
          >
            <span className="text-sm text-muted-foreground">
              {product.stock} units
            </span>

            <ProductStockBadge
              stock={product.stock}
              reorderLevel={product.reorderLevel}
            />
          </div>
        </div>
      </div>

      {/* Card Footer */}

      <div
        className="
    flex items-center justify-between
    border-t border-border
    px-4 py-3
  "
      >
        <span className="text-xs text-muted-foreground">
          Product actions
        </span>

        <ProductActions
          product={product}
          disabled={selectionDisabled}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          onDuplicate={onDuplicate}
        />
      </div>
    </Card>
  );
}
