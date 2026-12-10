import Badge from "@/components/ui/Badge";

import type { ProductStatus } from "@/types/product";

interface ProductStatusBadgeProps {
  status: ProductStatus;
}

export default function ProductStatusBadge({
  status,
}: ProductStatusBadgeProps) {
  const isActive = status === "active";

  return (
    <Badge variant={isActive ? "success" : "neutral"}>
      {isActive ? "Active" : "Inactive"}
    </Badge>
  );
}