import { useId, useRef, useState } from "react";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import {
  defaultProductFilters,
  getActiveFilterKeys,
  getCategoryFilterLabel,
  getCategoryFilterValue,
  getPriceFilterError,
  productStockFilterLabels,
} from "@/lib/product-filters";
import type { ProductFilterValues } from "@/types/product";

interface ProductFiltersProps {
  filters: ProductFilterValues;
  searchDraft: string;
  categories: readonly string[];
  onChange: <K extends keyof ProductFilterValues>(key: K, value: ProductFilterValues[K]) => void;
  onReset: () => void;
}

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

const stockOptions = Object.entries(productStockFilterLabels).map(([value, label]) => ({
  value,
  label,
}));

export default function ProductFilters({ filters, searchDraft, categories, onChange, onReset }: ProductFiltersProps) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchId = useId();
  const advancedId = useId();
  const priceError = getPriceFilterError(filters);
  const showAdvanced = advancedOpen || priceError !== null;
  const activeCount = getActiveFilterKeys(filters).length;
  const categoryOptions = [
    { value: defaultProductFilters.category, label: "All Categories" },
    ...categories.map((category) => ({ value: getCategoryFilterValue(category), label: category })),
  ];
  if (!categoryOptions.some(({ value }) => value === filters.category)) {
    categoryOptions.push({
      value: filters.category,
      label: getCategoryFilterLabel(filters.category) || "Unavailable category",
    });
  }

  return (
    <section aria-label="Product filters" className="space-y-4 rounded-card border border-border bg-card p-4 shadow-card">
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 2xl:grid-cols-12">
        <div className="min-w-0 space-y-1.5 2xl:col-span-5">
          <label htmlFor={searchId} className="block text-sm font-medium text-foreground">
            Search products
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id={searchId}
              ref={searchRef}
              type="search"
              placeholder="Name, SKU or description"
              autoComplete="off"
              value={searchDraft}
              onChange={(event) => onChange("search", event.target.value)}
              className="pr-12 pl-9 motion-reduce:transition-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searchDraft && (
              <Button
                size="sm"
                variant="ghost"
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 size-8 -translate-y-1/2 p-0"
                onClick={() => {
                  onChange("search", "");
                  searchRef.current?.focus();
                }}
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="min-w-0 2xl:col-span-3">
          <Select
            label="Category"
            options={categoryOptions}
            value={filters.category}
            onChange={(event) => onChange("category", event.target.value)}
            className="truncate motion-reduce:transition-none"
          />
        </div>

        <div className="min-w-0 2xl:col-span-2">
          <Select
            label="Status"
            options={statusOptions}
            value={filters.status}
            onChange={(event) => onChange("status", event.target.value as ProductFilterValues["status"])}
            className="truncate motion-reduce:transition-none"
          />
        </div>

        <Button
          variant="outline"
          aria-expanded={showAdvanced}
          aria-controls={advancedId}
          disabled={priceError !== null}
          onClick={() => setAdvancedOpen((current) => !current)}
          className="px-2 2xl:col-span-2"
        >
          <SlidersHorizontal aria-hidden="true" className="size-4 shrink-0" />
          Advanced filters
          <ChevronDown aria-hidden="true" className={`size-4 shrink-0 ${showAdvanced ? "rotate-180" : ""}`} />
        </Button>
      </div>

      <div id={advancedId} hidden={!showAdvanced} className="border-t border-border pt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Select
            label="Stock availability"
            options={stockOptions}
            value={filters.stock}
            onChange={(event) => onChange("stock", event.target.value as ProductFilterValues["stock"])}
            className="motion-reduce:transition-none"
          />
          <Input
            label="Minimum price (৳)"
            inputMode="decimal"
            value={filters.minPrice}
            onChange={(event) => onChange("minPrice", event.target.value)}
            error={priceError?.minPrice}
            className="motion-reduce:transition-none"
          />
          <Input
            label="Maximum price (৳)"
            inputMode="decimal"
            value={filters.maxPrice}
            onChange={(event) => onChange("maxPrice", event.target.value)}
            error={priceError?.maxPrice}
            className="motion-reduce:transition-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {activeCount} active {activeCount === 1 ? "filter" : "filters"}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          disabled={activeCount === 0 && !searchDraft && !filters.search && !filters.minPrice && !filters.maxPrice}
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Reset filters
        </Button>
      </div>
    </section>
  );
}
