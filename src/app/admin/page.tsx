import type { Metadata } from "next";
import PageHeader from "@/components/admin/shared/PageHeader";
import DashboardStats from "@/components/admin/dashboard/DashboardStats";

import { dashboardStatistics } from "@/data/admin-dashboard";
import { dashboardStats } from "@/data/dashboard";

export const metadata: Metadata = {
  title: "Dashboard Overview"
}

export default function AdminDashboardPage() {
  return(
   <div className="space-y-6">
    <PageHeader
    title="Dashboard Overview"
    description="Monitor your store performance and business activity."
    />
    <DashboardStats 
     statistics={dashboardStatistics}/>
    </div>
  )
}