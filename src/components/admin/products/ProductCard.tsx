import Link from "next/link";

import { Pencil } from "lucide-react";

import { Card } from "@/components/ui/Card";

import ProductImage from "./ProductImage";
import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockBadge from "./ProductStockBadge";

import { formatCurrency } from "@/lib/formatters";

import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <Card
      className="
        group flex h-full min-w-0 flex-col
        overflow-hidden
        transition-shadow duration-300
        hover:shadow-card-hover
      "
    >
      {/* Product Image */}

      <div className="relative">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          variant="card"
        />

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
          flex items-center justify-end
          border-t border-border
          px-4 py-3
        "
      >
        <Link
          href={`/admin/products/${product.id}/edit`}
          aria-label={`Edit ${product.name}`}
          className="
            inline-flex items-center gap-2
            rounded-button px-3 py-2
            text-sm font-medium text-primary
            transition-colors
            hover:bg-primary/10
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <Pencil
            aria-hidden="true"
            className="size-4"
          />

          Edit Product
        </Link>
      </div>
    </Card>
  );
}