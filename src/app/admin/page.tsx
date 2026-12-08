import PageHeader from
  "@/components/admin/shared/PageHeader";

import StatCard from
  "@/components/dashboard/StatCard";

import {
  dashboardStats,
} from "@/data/dashboard";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back, Administrator."
      />

      <section
        aria-label="Dashboard statistics"
        className="
          grid grid-cols-1
          gap-4
          xs:grid-cols-2
          xl:grid-cols-4
        "
      >
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </section>
    </div>
  );
}