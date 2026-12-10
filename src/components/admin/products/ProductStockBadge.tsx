import Badge from "@/components/ui/Badge";
import { getProductStockStatus } from "@/lib/product-statistics";

const badges = {
  "out-of-stock": { variant: "danger", label: "Out of stock" },
  "low-stock": { variant: "warning", label: "Low stock" },
  "in-stock": { variant: "success", label: "In stock" },
} as const;

interface ProductStockBadgeProps {
  stock: number;
  reorderLevel: number;
}

export default function ProductStockBadge({
  stock,
  reorderLevel,
}: ProductStockBadgeProps) {
  const { variant, label } = badges[getProductStockStatus(stock, reorderLevel)];
  return <Badge variant={variant}>{label}</Badge>;
}
