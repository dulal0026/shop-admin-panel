import Badge from "@/components/ui/Badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import {
  recentOrders,
  type OrderStatus,
} from "@/data/dashboard";

const statusVariants = {
  Delivered: "success",
  Pending: "warning",
  Processing: "info",
  Cancelled: "danger",
} as const satisfies Record<
  OrderStatus,
  "success" | "warning" | "info" | "danger"
>;

export default function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Recent Orders
        </CardTitle>

        <CardDescription>
          Latest customer transactions
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table
            aria-label="Recent customer orders"
            className="
              w-full min-w-[650px]
              text-left text-sm
            "
          >
            <thead>
              <tr className="border-b border-border bg-muted">
                {[
                  "Order ID",
                  "Customer",
                  "Product",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="
                      px-4 py-3
                      font-medium
                      text-muted-foreground
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="
                    border-b border-border
                    transition-colors
                    last:border-b-0
                    hover:bg-muted/50
                  "
                >
                  <td className="whitespace-nowrap px-4 py-4 font-medium">
                    {order.id}
                  </td>

                  <td className="px-4 py-4">
                    {order.customer}
                  </td>

                  <td className="px-4 py-4">
                    {order.product}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 font-medium tabular-nums">
                    ৳{order.amount.toLocaleString("en-BD")}
                  </td>

                  <td className="px-4 py-4">
                    <Badge
                      variant={
                        statusVariants[order.status]
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}