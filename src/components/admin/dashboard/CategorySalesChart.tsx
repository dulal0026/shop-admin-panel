"use client"

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts"

import {
    Card,
    CardTitle,
    CardHeader,
    CardDescription,
    CardContent
} from "@/components/ui/Card"

import {
    formatCurrency,
    formatCompactNumber
} from "@/lib/formatters"

import type { 
    CategorySales 
} from "@/types/dashboard"

interface CategorySalesChartProps {
    data: CategorySales[]
}

export default function CategorySalesChart({
  data,
}: CategorySalesChartProps) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>
          Category Sales
        </CardTitle>

        <CardDescription>
          Sales performance by product category.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-64 w-full sm:h-80">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                bottom: 0,
                left: 0,
              }}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 12,
                }}
              />

              <YAxis
                width={55}
                axisLine={false}
                tickLine={false}
                domain={[0, "auto"]}
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 12,
                }}
                tickFormatter={(value) =>
                  `৳${formatCompactNumber(value)}`
                }
              />

              <Tooltip
                cursor={{
                  fill: "var(--muted)",
                }}
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Sales",
                ]}
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                }}
                labelStyle={{
                  color: "var(--card-foreground)",
                }}
                itemStyle={{
                  color: "var(--foreground)",
                }}
              />

              <Bar
                dataKey="sales"
                fill="var(--primary)"
                radius={[6, 6, 0, 0]}
                maxBarSize={55}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}