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

export type OrderStatus = 
| "Delivered"
| "Pending"
| "Processing"
| "Cancelled"

export interface OrderStatusData {
    status: OrderStatus
    count: number
}

export interface RecentOrder {
    id: string
    customer: string
    product: string
    amount: number
    date: string
    status: OrderStatus
}

export interface InventoryItem {
    id: number
    name: string
    category: string
    stock: number
    reorderLevel: number
}

export type DashboardDateRange =
  | "7d"
  | "30d"
  | "90d"
  | "365d";

export interface DateRangeOption {
  value: DashboardDateRange;
  label: string;
}

export interface DashboardPeriodData {
  statistics: DashboardStatics;
  revenue: RevenueData[];
  categorySales: CategorySales[];
  orderStatus: OrderStatusData[];
  recentOrders: RecentOrder[];
}