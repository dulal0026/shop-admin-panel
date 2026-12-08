import type { ReactNode } from "react";

import {
  Card,
  CardContent,
} from "@/components/ui/Card";

import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: ReactNode;
  description?: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon,
  description = "vs. last month",
}: StatCardProps) {
  const isPositive = (change ?? 0) > 0;
  const isNegative = (change ?? 0) < 0;

  return (
    <Card
      className="
        transition-shadow
        hover:shadow-card-hover
      "
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>

          {icon && (
            <div
              aria-hidden="true"
              className="
                grid size-10 shrink-0
                place-items-center
                rounded-button
                bg-primary/10 text-primary
                text-xl
              "
            >
              {icon}
            </div>
          )}
        </div>

        <p className="mt-3 break-words text-2xl font-bold tracking-heading tabular-nums">
          {value}
        </p>

        {change !== undefined && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "text-sm font-medium",

                isPositive && "text-success",
                isNegative && "text-danger",

                !isPositive &&
                  !isNegative &&
                  "text-muted-foreground"
              )}
            >
              {isPositive ? "+" : ""}
              {change}%
            </span>

            <span className="text-xs text-muted-foreground">
              {description}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}