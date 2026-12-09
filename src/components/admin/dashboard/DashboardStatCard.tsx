import {
    TrendingUp,
    TrendingDown,
    Minus,
    type LucideIcon
} from "lucide-react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

import {
    formatCurrency,
    formatNumber
} from "@/lib/formatters";

import type { DashboardMetric } from "@/types/dashboard";

interface DashboardStatCardProps {
    metric: DashboardMetric,
    icon: LucideIcon
}

export default function DashboardStatCard({
    metric,
    icon: Icon
}: DashboardStatCardProps) {
    const isPositive = metric.growth > 0
    const isNegative = metric.growth < 0

    const GrowthIcon = isPositive
        ? TrendingUp
        : isNegative
            ? TrendingDown
            : Minus

    const formatValue = metric.format === "currency"
        ? formatCurrency(metric.value)
        : formatNumber(metric.value)

    return (
         <Card
        className="
    min-w-0 p-5
    transition-shadow
    hover: shadow-card-hover
    "
    >
        <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted-forground">
                {metric.title}
            </p>
            <div
                className="
            grid size-11 shrink-0
            place-items-center
            rounded-button
            bg-primary/10 text-primary">
                <Icon
                    aria-hidden="true"
                    className="size-5"
                />
            </div>
        </div>
        <p
            className="
        mt-3 break-words
        text-2xl font-bold
        tracking-tight tebular-nums
        "
        >
            {formatValue}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
            className={cn(
                "inline-flex items-center gap-1",
                "text-xs font-semibold",
                isPositive && "text-success",
                isNegative && "text-danger",
                !isPositive &&
                !isNegative && 
                "text-muted-foreground"
            )}>
                <GrowthIcon
                aria-hidden="true"
                className="size-4"/>
                {isPositive && "+"}
                {metric.growth}%
            </span>
            <span className="text-xs text-muted-foreground">
                vs previous period
            </span>

        </div>
    </Card>
    )
}