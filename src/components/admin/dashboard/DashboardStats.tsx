import {
    Wallet,
    ShoppingCart,
    Users
} from "lucide-react";

import DashboardStatCard from "./DashboardStatCard";
import type { DashboardStatics } from "@/types/dashboard";

interface DashboardStatsProps {
    statistics: DashboardStatics
}

export default function DashboardStats({
    statistics
}: DashboardStatsProps) {
    return (
        <section
            aria-label="Business statistics"
            className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2
        xl:grid-cols-3">
            <DashboardStatCard
                metric={statistics.revenue}
                icon={Wallet}
            />
            <DashboardStatCard
                metric={statistics.orders}
                icon={ShoppingCart}
            />
            <DashboardStatCard
                metric={statistics.customers}
                icon={Users}
            />
        </section>
    )
}
