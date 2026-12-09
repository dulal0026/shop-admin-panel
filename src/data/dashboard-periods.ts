import {
  dashboardStatistics,
  revenueData,
  categorySales,
  orderStatusData,
  recentOrders,
} from "@/data/admin-dashboard";

import type {
  DashboardDateRange,
  DashboardPeriodData,
} from "@/types/dashboard";

const last30Days: DashboardPeriodData = {
  statistics: dashboardStatistics,
  revenue: revenueData,
  categorySales,
  orderStatus: orderStatusData,
  recentOrders,
};

export const dashboardDataByRange: Record<
  DashboardDateRange,
  DashboardPeriodData
> = {
  "7d": {
    ...last30Days,
    orderStatus: [
      { status: "Delivered", count: 40 },
      { status: "Pending", count: 13 },
      { status: "Processing", count: 6 },
      { status: "Cancelled", count: 3 },
    ],
    recentOrders: recentOrders.slice(0, 3),
  },

  "30d": last30Days,

  "90d": {
    ...last30Days,
    orderStatus: [
      { status: "Delivered", count: 490 },
      { status: "Pending", count: 151 },
      { status: "Processing", count: 76 },
      { status: "Cancelled", count: 39 },
    ],
  },

  "365d": {
    ...last30Days,
    orderStatus: [
      { status: "Delivered", count: 1966 },
      { status: "Pending", count: 605 },
      { status: "Processing", count: 302 },
      { status: "Cancelled", count: 151 },
    ],
  },
};