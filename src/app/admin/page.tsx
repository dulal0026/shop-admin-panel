import type { Metadata } from "next";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import DashboardStats from
  "@/components/admin/dashboard/DashboardStats";

import RevenueChart from
  "@/components/admin/dashboard/RevenueChart";

import CategorySalesChart from
  "@/components/admin/dashboard/CategorySalesChart";

import {
  dashboardStatistics,
  revenueData,
  categorySales,
} from "@/data/admin-dashboard";

export const metadata: Metadata = {
  title: "Dashboard Overview",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your store performance and business activity."
      />

      {/* KPI Cards */}

      <DashboardStats
        statistics={dashboardStatistics}
      />

      {/* Dashboard Charts */}

      <section
        aria-label="Sales analytics"
        className="
          grid grid-cols-1 gap-6
          xl:grid-cols-2
        "
      >
        <RevenueChart
          data={revenueData}
        />

        <CategorySalesChart
          data={categorySales}
        />
      </section>
    </div>
  );
}