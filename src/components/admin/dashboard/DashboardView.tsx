"use client";

import { useState } from "react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import DashboardToolbar from "./DashboardToolbar";
import DashboardStats from "./DashboardStats";
import RevenueChart from "./RevenueChart";
import CategorySalesChart from "./CategorySalesChart";
import OrderStatusChart from "./OrderStatusChart";
import RecentOrders from "./RecentOrders";
import InventoryAlerts from "./InventoryAlerts";

import {
  DEFAULT_DATE_RANGE,
  dateRangeOptions,
} from "@/config/dashboard";

import {
  dashboardDataByRange,
} from "@/data/dashboard-periods";

import {
  inventoryItems,
} from "@/data/admin-dashboard";

import type {
  DashboardDateRange,
} from "@/types/dashboard";

export default function DashboardView() {
  const [selectedRange, setSelectedRange] =
    useState<DashboardDateRange>(
      DEFAULT_DATE_RANGE
    );

  const dashboardData =
    dashboardDataByRange[selectedRange];

  const selectedRangeLabel =
    dateRangeOptions.find(
      (option) => option.value === selectedRange
    )?.label ?? "";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your store performance and business activity."
        actions={
          <DashboardToolbar
            selectedRange={selectedRange}
            onRangeChange={setSelectedRange}
          />
        }
      />

      <div
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        Reporting period:{" "}
        <span className="font-medium text-foreground">
          {selectedRangeLabel}
        </span>
      </div>

      {/* KPI Cards */}

      <DashboardStats
        statistics={dashboardData.statistics}
      />

      {/* Sales Analytics */}

      <section
        aria-label="Sales analytics"
        className="
          grid grid-cols-1 gap-6
          xl:grid-cols-2
        "
      >
        <RevenueChart
          data={dashboardData.revenue}
        />

        <CategorySalesChart
          data={dashboardData.categorySales}
        />
      </section>

      {/* Order Status and Inventory */}

      <section
        aria-label="Orders and inventory analytics"
        className="
          grid grid-cols-1 items-start gap-6
          xl:grid-cols-2
        "
      >
        <OrderStatusChart
          data={dashboardData.orderStatus}
        />

        <InventoryAlerts
          items={inventoryItems}
        />
      </section>

      {/* Recent Orders */}

      <RecentOrders
        orders={dashboardData.recentOrders}
      />
    </div>
  );
}