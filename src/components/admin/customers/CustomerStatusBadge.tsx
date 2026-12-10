import Badge from "@/components/ui/Badge";
import type { CustomerStatus } from "@/types/customer";

export default function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  const active = status === "active";
  return <Badge variant={active ? "success" : "neutral"}>{active ? "Active" : "Inactive"}</Badge>;
}
