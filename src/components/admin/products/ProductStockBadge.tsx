import Badge from "@/components/ui/Badge";

interface ProductStockBadgeProps {
  stock: number;
  reorderLevel: number;
}

export default function ProductStockBadge({
  stock,
  reorderLevel,
}: ProductStockBadgeProps) {
  if (stock === 0) {
    return (
      <Badge variant="danger">
        Out of stock
      </Badge>
    );
  }

  if (stock <= reorderLevel) {
    return (
      <Badge variant="warning">
        Low stock
      </Badge>
    );
  }

  return (
    <Badge variant="success">
      In stock
    </Badge>
  );
}