import { X } from "lucide-react";

import Button from "@/components/ui/Button";
import {
  getActiveFilterKeys,
  getCategoryFilterLabel,
  productStockFilterLabels,
} from "@/lib/product-filters";
import type { ProductFilterValues } from "@/types/product";

interface ProductFilterChipsProps {
  filters: ProductFilterValues;
  onRemove: (key: keyof ProductFilterValues) => void;
  onReset: () => void;
}

export default function ProductFilterChips({ filters, onRemove, onReset }: ProductFilterChipsProps) {
  const keys = getActiveFilterKeys(filters);
  if (keys.length === 0) return null;

  const labels: Record<keyof ProductFilterValues, string> = {
    search: `Search: ${filters.search.trim()}`,
    category: `Category: ${getCategoryFilterLabel(filters.category)}`,
    status: `Status: ${filters.status === "active" ? "Active" : "Inactive"}`,
    stock: `Stock: ${productStockFilterLabels[filters.stock]}`,
    minPrice: `Min price: ৳${filters.minPrice.trim()}`,
    maxPrice: `Max price: ৳${filters.maxPrice.trim()}`,
  };

  return (
    <div role="group" aria-label="Active product filters" className="flex flex-wrap items-center gap-2">
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          aria-label={`Remove filter ${labels[key]}`}
          onClick={() => onRemove(key)}
          className="inline-flex min-h-8 max-w-full cursor-pointer items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-left text-sm text-primary hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="min-w-0 [overflow-wrap:anywhere]">{labels[key]}</span>
          <X aria-hidden="true" className="size-4 shrink-0" />
        </button>
      ))}
      <Button variant="ghost" size="sm" onClick={onReset}>Clear All</Button>
    </div>
  );
}
