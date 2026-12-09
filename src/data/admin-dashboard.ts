import type { DashboardMetric, DashboardStatics } from "@/types/dashboard";

export const dashboardStatistics: DashboardStatics = {
    revenue: {
        title: "Total Revenue",
        value: 125450,
        growth: 12.5,
        format: "currency"
    },
    orders: {
        title: "Total Orders",
        value: 248,
        growth: 8.2,
        format: "number"
    },
    products: {
        title: "Total Products",
        value: 156,
        growth: 5.4,
        format: "number",
    },

    customers: {
        title: "Total Customers",
        value: 1284,
        growth: 10.1,
        format: "number",
    }
}