import { ArrowDown, ArrowUp } from "lucide-react";

import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import { getNextProductSort } from "@/lib/product-sorting";
import type { ProductSortKey, ProductSortValues } from "@/types/product";

interface ProductSortControlProps {
  sort: ProductSortValues;
  onChange: (sort: ProductSortValues) => void;
}

const sortLabels: Record<ProductSortKey, string> = {
  name: "Product name",
  sku: "SKU",
  category: "Category",
  price: "Price",
  stock: "Stock quantity",
  status: "Status",
  createdAt: "Created date",
  updatedAt: "Updated date",
};

const options = Object.entries(sortLabels).map(([value, label]) => ({ value, label }));

export default function ProductSortControl({ sort, onChange }: ProductSortControlProps) {
  const isAscending = sort.direction === "asc";
  const Icon = isAscending ? ArrowUp : ArrowDown;
  const direction = isAscending ? "Ascending" : "Descending";

  return (
    <div role="group" aria-label="Product sorting" className="flex flex-wrap items-center gap-2">
      <div className="min-w-36 flex-1">
        <Select
          aria-label="Sort by"
          options={options}
          value={sort.key}
          onChange={(event) => onChange({ key: event.target.value as ProductSortKey, direction: "asc" })}
          className="motion-reduce:transition-none"
        />
      </div>
      <Button
        variant="outline"
        aria-label={`${direction}. Switch to ${isAscending ? "descending" : "ascending"} order`}
        onClick={() => onChange(getNextProductSort(sort, sort.key))}
      >
        <Icon aria-hidden="true" className="size-4" />
        {direction}
      </Button>
    </div>
  );
}
