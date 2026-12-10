import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import type { CustomerStatistics } from "@/lib/customer-statistics";
import { formatNumber } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export default function CustomerStatusOverview({ statistics }: { statistics: CustomerStatistics }) {
  const { total, active, inactive } = statistics;
  const statuses = [
    { count: active, label: "Active Customers", color: "bg-success" },
    { count: inactive, label: "Inactive Customers", color: "bg-muted-foreground" },
  ];

  return (
    <Card role="region" aria-labelledby="customer-status-heading">
      <CardHeader>
        <CardTitle id="customer-status-heading">Customer Status Overview</CardTitle>
        <CardDescription>{formatNumber(total)} total {total === 1 ? "customer" : "customers"}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {statuses.map(({ count, label, color }) => {
          const percentage = total > 0 ? (count / total) * 100 : 0;
          const formattedPercentage = percentage.toFixed(1);

          return (
            <div key={label} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                <span className="font-medium text-foreground">{label}</span>
                <span className="text-muted-foreground tabular-nums">
                  {formatNumber(count)} ({formattedPercentage}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Number(formattedPercentage)}
                aria-valuetext={`${formatNumber(count)} of ${formatNumber(total)} customers (${formattedPercentage}%)`}
                className="h-2 w-full overflow-hidden rounded-full bg-muted"
              >
                <div className={cn("h-full rounded-full", color)} style={{ width: `${percentage}%` }} />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
