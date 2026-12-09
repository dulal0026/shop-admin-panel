import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import { formatCurrency } from "@/lib/formatters";

import type {
  RecentOrder,
  OrderStatus,
} from "@/types/dashboard";

interface RecentOrdersProps {
  orders: RecentOrder[];
}

const statusVariants = {
  Delivered: "success",
  Pending: "warning",
  Processing: "info",
  Cancelled: "danger",
} as const satisfies Record<
  OrderStatus,
  "success" | "warning" | "info" | "danger"
>;

export default function RecentOrders({
  orders,
}: RecentOrdersProps) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Recent Orders</CardTitle>

            <CardDescription>
              Latest customer transactions.
            </CardDescription>
          </div>

          <Link
            href="/admin/orders"
            className="
              inline-flex items-center gap-2
              rounded-button px-3 py-2
              text-sm font-medium text-primary
              transition-colors
              hover:bg-primary/10
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >
            View all orders

            <ArrowRight
              aria-hidden="true"
              className="size-4"
            />
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        <div
          role="region"
          aria-label="Scrollable recent orders table"
          tabIndex={0}
          className="
            overflow-x-auto rounded-lg
            border border-border
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <table
            aria-label="Recent orders"
            className="
              w-full min-w-[760px]
              text-left text-sm
            "
          >
            <thead className="bg-muted">
              <tr>
                {[
                  "Order ID",
                  "Customer",
                  "Product",
                  "Date",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      whitespace-nowrap px-4 py-3
                      font-medium text-muted-foreground
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="
                    border-t border-border
                    transition-colors
                    hover:bg-muted/50
                  "
                >
                  <td className="whitespace-nowrap px-4 py-4 font-medium">
                    {order.id}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    {order.customer}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4">
                    {order.product}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                    {order.date}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 font-medium tabular-nums">
                    {formatCurrency(order.amount)}
                  </td>

                  <td className="px-4 py-4">
                    <Badge
                      variant={statusVariants[order.status]}
                    >
                      {order.status}
                    </Badge>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="p-10 text-center text-muted-foreground"
                  >
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}