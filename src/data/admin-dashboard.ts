import type {
  DashboardStatics,
  RevenueData,
  CategorySales,
  OrderStatusData,
  RecentOrder,
  InventoryItem
} from "@/types/dashboard";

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

export const revenueData: RevenueData[] = [
  {
    label: "Week 1",
    revenue: 24500,
  },
  {
    label: "Week 2",
    revenue: 31200,
  },
  {
    label: "Week 3",
    revenue: 28750,
  },
  {
    label: "Week 4",
    revenue: 41000,
  },
];

export const categorySales: CategorySales[] = [
  {
    category: "Fruit",
    sales: 42000,
  },
  {
    category: "Flower",
    sales: 28500,
  },
  {
    category: "Indoor",
    sales: 38000,
  },
  {
    category: "Other",
    sales: 16950,
  },
];

export const orderStatusData: OrderStatusData[] = [
  {
    status: "Delivered",
    count: 161,
  },
  {
    status: "Pending",
    count: 50,
  },
  {
    status: "Processing",
    count: 25,
  },
  {
    status: "Cancelled",
    count: 12,
  },
];

export const recentOrders: RecentOrder[] = [
  {
    id: "ORD-1005",
    customer: "Rahim Ahmed",
    product: "Mango Tree",
    amount: 850,
    date: "2026-12-09",
    status: "Delivered",
  },
  {
    id: "ORD-1004",
    customer: "Karim Hasan",
    product: "Red Rose",
    amount: 450,
    date: "2026-12-08",
    status: "Pending",
  },
  {
    id: "ORD-1003",
    customer: "Nusrat Jahan",
    product: "Snake Plant",
    amount: 1250,
    date: "2026-12-07",
    status: "Processing",
  },
  {
    id: "ORD-1002",
    customer: "Sadia Islam",
    product: "Lemon Tree",
    amount: 650,
    date: "2026-12-06",
    status: "Cancelled",
  },
  {
    id: "ORD-1001",
    customer: "Tanvir Rahman",
    product: "Guava Tree",
    amount: 750,
    date: "2026-12-05",
    status: "Delivered",
  },
];

export const inventoryItems: InventoryItem[] = [
  {
    id: 1,
    name: "Mango Tree",
    category: "Fruit Trees",
    stock: 24,
    reorderLevel: 10,
  },
  {
    id: 2,
    name: "Red Rose",
    category: "Flowering Plants",
    stock: 3,
    reorderLevel: 10,
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Indoor Plants",
    stock: 5,
    reorderLevel: 10,
  },
  {
    id: 4,
    name: "Lemon Tree",
    category: "Fruit Trees",
    stock: 0,
    reorderLevel: 10,
  },
  {
    id: 5,
    name: "Guava Tree",
    category: "Fruit Trees",
    stock: 32,
    reorderLevel: 15,
  },
];