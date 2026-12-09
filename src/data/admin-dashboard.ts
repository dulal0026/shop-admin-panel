import type { DashboardStatics,
    RevenueData,
    CategorySales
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