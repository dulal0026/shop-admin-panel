import { Users } from "lucide-react";

import Avatar from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { parseUtcDate } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

import CustomerStatusBadge from "./CustomerStatusBadge";

const columns = ["Customer", "Phone", "City", "Status", "Joined Date"];
const joinedDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const cellClassName = "border-b border-border px-4 py-4 align-middle group-last:border-b-0";

export function CustomerEmptyState({
  title = "No customers found",
  description = "Customer records will appear here.",
}: { title?: string; description?: string }) {
  return (
    <Card className="flex flex-col items-center gap-3 border-dashed px-6 py-12 text-center">
      <Users aria-hidden="true" className="size-10 text-muted-foreground" />
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Card>
  );
}

export default function CustomerTable({ customers }: { customers: readonly Customer[] }) {
  if (customers.length === 0) return <CustomerEmptyState />;

  return (
    <Card
      role="region"
      aria-label="Customer directory table"
      tabIndex={0}
      className="relative max-h-[600px] min-w-0 overflow-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <table aria-label="Customers" className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-sm">
        <thead className="sticky top-0 z-10 bg-muted">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="whitespace-nowrap border-b border-border px-4 py-3 font-medium text-muted-foreground">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => {
            const registeredAt = parseUtcDate(customer.createdAt);
            return (
              <tr key={customer.id} className="group transition-colors hover:bg-muted/60 focus-within:bg-muted/60 motion-reduce:transition-none">
                <td className={cellClassName}>
                  <div className="flex items-center gap-3">
                    <Avatar decorative name={customer.name} src={customer.avatarUrl} />
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                      <p className="font-medium text-foreground">{customer.name}</p>
                      <p className="text-muted-foreground">{customer.email}</p>
                      <p className="text-xs text-muted-foreground">{customer.customerCode}</p>
                    </div>
                  </div>
                </td>
                <td className={cn(cellClassName, "whitespace-nowrap tabular-nums")}>{customer.phone}</td>
                <td className={cellClassName}>{customer.city}</td>
                <td className={cellClassName}><CustomerStatusBadge status={customer.status} /></td>
                <td className={cn(cellClassName, "whitespace-nowrap tabular-nums")}>
                  {Number.isFinite(registeredAt) ? (
                    <time dateTime={new Date(registeredAt).toISOString()}>{joinedDate.format(registeredAt)}</time>
                  ) : (
                    <span className="text-muted-foreground">Unavailable</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}
