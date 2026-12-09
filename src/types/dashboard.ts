export type MetricFormat = "currency" | "number"

export interface DashboardMetric {
    title: string
    value: number
    growth: number
    format: MetricFormat
}

export interface DashboardStatics {
    revenue: DashboardMetric
    orders: DashboardMetric
    products: DashboardMetric
    customers: DashboardMetric
}