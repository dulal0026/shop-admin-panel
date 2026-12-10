import Link from "next/link";

import {
  Sprout,
  Pencil,
} from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockBadge from "./ProductStockBadge";

import { formatCurrency } from "@/lib/formatters";

import type { Product } from "@/types/product";
import ProductImage from "./ProductImage";

interface ProductTableProps {
  products: Product[];
}

const tableHeaders = [
  "Product",
  "Category",
  "Price",
  "Stock",
  "Status",
  "Actions",
];

export default function ProductTable({
  products,
}: ProductTableProps) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Product List</CardTitle>

        <CardDescription>
          All products in your store.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div
          role="region"
          aria-label="Scrollable product table"
          tabIndex={0}
          className="
            overflow-x-auto rounded-lg
            border border-border
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <table
            aria-label="Products"
            className="
              w-full min-w-[900px]
              text-left text-sm
            "
          >
            <thead className="bg-muted">
              <tr>
                {tableHeaders.map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      whitespace-nowrap px-4 py-3
                      font-medium text-muted-foreground
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="
                    border-t border-border
                    transition-colors
                    hover:bg-muted/50
                  "
                >
                  {/* Product */}

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.name}
                        variant="thumbnail"
                      />

                      <div className="min-w-0">
                        <p className="font-medium">
                          {product.name}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {product.sku}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}

                  <td className="whitespace-nowrap px-4 py-4">
                    {product.category}
                  </td>

                  {/* Price */}

                  <td
                    className="
                      whitespace-nowrap px-4 py-4
                      font-medium tabular-nums
                    "
                  >
                    {formatCurrency(product.price)}
                  </td>

                  {/* Stock */}

                  <td className="px-4 py-4">
                    <div className="flex flex-col items-start gap-1">
                      <span className="font-medium tabular-nums">
                        {product.stock} units
                      </span>

                      <ProductStockBadge
                        stock={product.stock}
                        reorderLevel={product.reorderLevel}
                      />
                    </div>
                  </td>

                  {/* Status */}

                  <td className="px-4 py-4">
                    <ProductStatusBadge
                      status={product.status}
                    />
                  </td>

                  {/* Actions */}

                  <td className="px-4 py-4">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      aria-label={`Edit ${product.name}`}
                      title={`Edit ${product.name}`}
                      className="
                        inline-grid size-9
                        place-items-center
                        rounded-button
                        text-muted-foreground
                        transition-colors
                        hover:bg-muted
                        hover:text-primary
                        focus-visible:outline-2
                        focus-visible:outline-ring
                      "
                    >
                      <Pencil
                        aria-hidden="true"
                        className="size-4"
                      />
                    </Link>
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td
                    colSpan={tableHeaders.length}
                    className="p-10 text-center"
                  >
                    <Sprout
                      aria-hidden="true"
                      className="mx-auto size-10 text-muted-foreground"
                    />

                    <p className="mt-3 font-medium">
                      No products found
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Add a product to get started.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-sm text-muted-foreground">
          Showing {products.length} of {products.length} products
        </div>
      </CardContent>
    </Card>
  );
}