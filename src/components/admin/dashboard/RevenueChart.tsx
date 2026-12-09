"use client"

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts"

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/Card"

import {
    formatCurrency,
    formatCompactNumber
} from "@/lib/formatters"

import type { RevenueData } from "@/types/dashboard"
import { Flag } from "lucide-react"

interface RevenueChartProps {
    data: RevenueData[]
}

export default function RevenueChart({
    data
}: RevenueChartProps) {
    return (
        <Card className="min-w-0">
            <CardHeader>
                <CardTitle>
                    Revenue Overview
                </CardTitle>
                <CardDescription>
                    Revenue performance over the last four weeks.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-64 w-full sm:h-80">
                    <ResponsiveContainer
                        width="100%"
                        height="100%">
                        <LineChart
                            data={data}
                            margin={{
                                top: 10,
                                right: 15,
                                bottom: 0,
                                left: 0
                            }}>
                            <CartesianGrid
                                stroke="var(--border)"
                                strokeDasharray="4 4"
                                vertical={false} />

                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--muted-foreground)",
                                    fontSize: 12
                                }} />
                            <YAxis
                                width={55}
                                axisLine={false}
                                tickLine={false}
                                domain={[0, "auto"]}
                                tick={{
                                    fill: "var(--muted-foreground)",
                                    fontSize: 12
                                }}
                                tickFormatter={(value) => `BDT${formatCompactNumber(value)}`}
                            />

                            <Tooltip
                                formatter={(value) => [
                                    formatCurrency(Number(value)),
                                    "Revenue"
                                ]}
                                contentStyle={{
                                    background: "var --(card)",
                                    border: "1px solid var(--border)",
                                    borderRadius: "12px"
                                }}
                                labelStyle={{
                                    color: "var(--card-foreground)"
                                }}
                                itemStyle={{
                                    color: "var--(foreground)"
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="var(--primary)"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                                isAnimationActive={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )

}