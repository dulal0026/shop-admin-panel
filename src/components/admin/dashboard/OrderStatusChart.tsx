"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import { formatNumber } from "@/lib/formatters";

import type {
  OrderStatus,
  OrderStatusData,
} from "@/types/dashboard";

interface OrderStatusChartProps {
  data: OrderStatusData[];
}

const statusColors: Record<OrderStatus, string> = {
  Delivered: "var(--success)",
  Pending: "var(--warning)",
  Processing: "var(--info)",
  Cancelled: "var(--danger)",
};

export default function OrderStatusChart({
  data,
}: OrderStatusChartProps) {
  const total = data.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Order Status</CardTitle>

        <CardDescription>
          Distribution of customer orders.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="relative h-64 w-full">
          {total > 0 && (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="90%"
                  paddingAngle={3}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {data.map((item) => (
                    <Cell
                      key={item.status}
                      fill={statusColors[item.status]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value, name) => [
                    `${formatNumber(Number(value))} orders`,
                    name,
                  ]}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                  itemStyle={{
                    color: "var(--foreground)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}

          {/* Center content */}

          <div
            className="
              pointer-events-none
              absolute inset-0
              flex flex-col
              items-center justify-center
            "
          >
            <p className="text-3xl font-bold tabular-nums">
              {formatNumber(total)}
            </p>

            <p className="text-sm text-muted-foreground">
              Total Orders
            </p>
          </div>
        </div>

        {/* Custom legend */}

        <div className="mt-4 space-y-3">
          {data.map((item) => {
            const percentage =
              total > 0
                ? (item.count / total) * 100
                : 0;

            return (
              <div
                key={item.status}
                className="
                  flex items-center
                  justify-between gap-3
                "
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-full"
                    style={{
                      backgroundColor:
                        statusColors[item.status],
                    }}
                  />

                  <span className="text-sm">
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tabular-nums">
                    {formatNumber(item.count)}
                  </span>

                  <span className="w-14 text-right text-xs text-muted-foreground tabular-nums">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}