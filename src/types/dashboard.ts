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

export interface RevenueData{
    label: string
    revenue: number
}

export interface CategorySales {
    category: string
    sales: number
}