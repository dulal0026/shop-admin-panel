import { Sprout } from "lucide-react";

import { Card } from "@/components/ui/Card";
import Checkbox from "@/components/ui/Checkbox";
import SortableTableHeader from "@/components/ui/SortableTableHeader";
import { formatCurrency } from "@/lib/formatters";
import { getSelectionState } from "@/lib/product-selection";
import { cn } from "@/lib/utils";
import type {
  Product,
  ProductActionHandlers,
  ProductPageSelectionHandlers,
  ProductSortKey,
  ProductSortValues,
  TableDensity,
} from "@/types/product";

import ProductActions from "./ProductActions";
import ProductImage from "./ProductImage";
import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockBadge from "./ProductStockBadge";

interface ProductTableProps extends ProductActionHandlers, ProductPageSelectionHandlers {
  products: Product[];
  sort: ProductSortValues;
  onSort: (key: ProductSortKey) => void;
  density: TableDensity;
  striped: boolean;
  selectionDisabled?: boolean;
}

const sortableColumns = [
  { key: "name", label: "Product", align: "left" },
  { key: "category", label: "Category", align: "left" },
  { key: "price", label: "Price", align: "right" },
  { key: "stock", label: "Stock", align: "right" },
  { key: "status", label: "Status", align: "left" },
] as const;

export default function ProductTable({
  products,
  sort,
  onSort,
  density,
  striped,
  selectionDisabled = false,
  selectedIds,
  onSelectProduct,
  onSelectPage,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: ProductTableProps) {
  const compact = density === "compact";
  const { allSelected, someSelected } = getSelectionState(products.map((product) => product.id), selectedIds);
  const headerClassName = cn("border-b border-border px-4", compact ? "py-1.5" : "py-2.5");
  const cellClassName = cn(
    "border-b border-border px-4 align-middle group-last:border-b-0",
    compact ? "py-2" : "py-4",
  );

  return (
    <Card
      role="region"
      aria-label="Product catalog table"
      tabIndex={0}
      className="relative max-h-[600px] min-w-0 scroll-pt-14 overflow-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <table aria-label="Products" className="w-full min-w-[800px] border-separate border-spacing-0 text-sm">
        <thead className="sticky top-0 z-10 bg-muted">
          <tr>
            <th scope="col" className="w-14 border-b border-border pl-2">
              <label className="flex size-11 items-center justify-center">
                <Checkbox
                  aria-label="Select all products on this page"
                  checked={allSelected}
                  indeterminate={someSelected}
                  disabled={products.length === 0 || selectionDisabled}
                  onChange={(event) => onSelectPage(event.target.checked)}
                />
              </label>
            </th>
            {sortableColumns.map(({ key, label, align }) => (
              <SortableTableHeader
                key={key}
                label={label}
                sortKey={key}
                currentSort={sort}
                onSort={onSort}
                align={align}
                className={headerClassName}
              />
            ))}
            <th scope="col" className={cn(headerClassName, "text-right font-medium text-muted-foreground")}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            const isSelected = selectedIds.has(product.id);
            return (
              <tr
                key={product.id}
                className={cn(
                  "group transition-colors motion-reduce:transition-none",
                  isSelected
                    ? "bg-primary/10 hover:bg-primary/15 focus-within:bg-primary/15"
                    : "hover:bg-muted/60 focus-within:bg-muted/60",
                  striped && !isSelected && "even:bg-muted/30 even:hover:bg-muted/60 even:focus-within:bg-muted/60",
                )}
              >
                <td className="border-b border-border pl-2 align-middle group-last:border-b-0">
                  <label className="flex size-11 cursor-pointer items-center justify-center">
                    <Checkbox
                      aria-label={`Select ${product.name}`}
                      checked={isSelected}
                      disabled={selectionDisabled}
                      onChange={(event) => onSelectProduct(product.id, event.target.checked)}
                    />
                  </label>
                </td>

                <td className={cellClassName}>
                  <div className={cn("flex items-center", compact ? "gap-2" : "gap-3")}>
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.name}
                      variant="thumbnail"
                      className={compact ? "size-8" : undefined}
                    />
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                      <p className="font-medium">{product.name}</p>
                      <p className={cn("text-xs text-muted-foreground", !compact && "mt-1")}>{product.sku}</p>
                    </div>
                  </div>
                </td>

                <td className={cn(cellClassName, "max-w-52 [overflow-wrap:anywhere]")}>{product.category}</td>

                <td className={cn(cellClassName, "text-right font-medium whitespace-nowrap tabular-nums")}>
                  {formatCurrency(product.price, "symbol")}
                </td>

                <td className={cn(cellClassName, "text-right")}>
                  <div className="flex flex-col items-end gap-1 whitespace-nowrap">
                    <span className="font-medium tabular-nums">{product.stock} units</span>
                    <ProductStockBadge stock={product.stock} reorderLevel={product.reorderLevel} />
                  </div>
                </td>

                <td className={cn(cellClassName, "whitespace-nowrap")}>
                  <ProductStatusBadge status={product.status} />
                </td>

                <td className={cellClassName}>
                  <div className="flex justify-end">
                    <ProductActions
                      product={product}
                      disabled={selectionDisabled}
                      onDelete={onDelete}
                      onToggleStatus={onToggleStatus}
                      onDuplicate={onDuplicate}
                    />
                  </div>
                </td>
              </tr>
            );
          })}

          {products.length === 0 && (
            <tr>
              <td colSpan={sortableColumns.length + 2} className="p-10 text-center">
                <Sprout aria-hidden="true" className="mx-auto size-10 text-muted-foreground" />
                <p className="mt-3 font-medium">No products found</p>
                <p className="mt-1 text-sm text-muted-foreground">Add a product to get started.</p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Card>
  );
}
