import { UserCheck, UserPlus, Users, UserX } from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";
import type { CustomerStatistics } from "@/lib/customer-statistics";
import { formatNumber } from "@/lib/formatters";

export default function CustomerStats({ statistics }: { statistics: CustomerStatistics }) {
  const cards = [
    { title: "Total Customers", count: statistics.total, Icon: Users },
    { title: "Active Customers", count: statistics.active, Icon: UserCheck },
    { title: "Inactive Customers", count: statistics.inactive, Icon: UserX },
    { title: "New This Month", count: statistics.newThisMonth, Icon: UserPlus },
  ];

  return (
    <section aria-label="Customer statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ title, count, Icon }) => (
        <StatCard key={title} title={title} value={formatNumber(count)} icon={<Icon className="size-5" />} />
      ))}
    </section>
  );
}
