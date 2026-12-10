import Button from "@/components/ui/Button";
import { getProductStatistics } from "@/lib/product-statistics";
import type { Product, ProductStockFilter } from "@/types/product";

interface ProductQuickFiltersProps {
  products: Product[];
  value: ProductStockFilter;
  onChange: (value: ProductStockFilter) => void;
}

export default function ProductQuickFilters({ products, value, onChange }: ProductQuickFiltersProps) {
  const { totalProducts, lowStockProducts, outOfStockProducts } = getProductStatistics(products);
  const options: { value: ProductStockFilter; label: string; count: number }[] = [
    { value: "all", label: "All Products", count: totalProducts },
    { value: "in-stock", label: "In Stock", count: totalProducts - lowStockProducts - outOfStockProducts },
    { value: "low-stock", label: "Low Stock", count: lowStockProducts },
    { value: "out-of-stock", label: "Out of Stock", count: outOfStockProducts },
  ];

  return (
    <div role="group" aria-label="Quick stock filters" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={value === option.value ? "primary" : "outline"}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label} ({option.count})
        </Button>
      ))}
    </div>
  );
}
