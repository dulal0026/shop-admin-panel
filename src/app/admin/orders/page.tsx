import type { Metadata } from "next";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import RecentOrders from
  "@/components/dashboard/RecentOrders";

export const metadata: Metadata = {
  title: "Orders",
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="View and manage customer orders."
      />

      <RecentOrders />
    </div>
  );
}