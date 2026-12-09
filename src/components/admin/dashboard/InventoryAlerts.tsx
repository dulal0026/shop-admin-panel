import Link from "next/link";

import {
  TriangleAlert,
  Package,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import Badge from "@/components/ui/Badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import { cn } from "@/lib/utils";

import type {
  InventoryItem,
} from "@/types/dashboard";

interface InventoryAlertsProps {
  items: InventoryItem[];
}

export default function InventoryAlerts({
  items,
}: InventoryAlertsProps) {
  const alertItems = items
    .filter(
      (item) => item.stock <= item.reorderLevel
    )
    .sort((a, b) => a.stock - b.stock);

  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TriangleAlert
            aria-hidden="true"
            className="size-5 text-warning"
          />

          <CardTitle>Inventory Alerts</CardTitle>
        </div>

        <CardDescription>
          Products requiring stock replenishment.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {alertItems.map((item) => {
          const isOutOfStock = item.stock === 0;

          const percentage =
            item.reorderLevel > 0
              ? Math.min(
                  100,
                  (item.stock / item.reorderLevel) * 100
                )
              : 0;

          return (
            <div
              key={item.id}
              className="space-y-3"
            >
              <div className="flex items-start gap-3">
                <div
                  className="
                    grid size-10 shrink-0
                    place-items-center
                    rounded-button bg-muted
                    text-muted-foreground
                  "
                >
                  <Package
                    aria-hidden="true"
                    className="size-5"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {item.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {item.category}
                  </p>
                </div>

                <Badge
                  variant={
                    isOutOfStock
                      ? "danger"
                      : "warning"
                  }
                >
                  {isOutOfStock
                    ? "Out of stock"
                    : "Low stock"}
                </Badge>
              </div>

              {/* Stock information */}

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">
                  Available: {item.stock}
                </span>

                <span className="text-muted-foreground">
                  Reorder level: {item.reorderLevel}
                </span>
              </div>

              {/* Progress bar */}

              <div
                role="meter"
                aria-label={`${item.name} stock relative to reorder level`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                aria-valuetext={`${item.stock} units available; reorder level ${item.reorderLevel}`}
                className="
                  h-2 overflow-hidden
                  rounded-full bg-muted
                "
              >
                <div
                  className={cn(
                    "h-full rounded-full",
                    "transition-[width] duration-300",
                    "motion-reduce:transition-none",
                    isOutOfStock
                      ? "bg-danger"
                      : "bg-warning"
                  )}
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Empty state */}

        {alertItems.length === 0 && (
          <div className="py-8 text-center">
            <CheckCircle
              aria-hidden="true"
              className="mx-auto size-10 text-success"
            />

            <p className="mt-3 font-medium">
              Inventory looks good
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              No products require replenishment.
            </p>
          </div>
        )}

        <div className="border-t border-border pt-4">
          <Link
            href="/admin/inventory"
            className="
              inline-flex items-center gap-2
              rounded-button px-2 py-1
              text-sm font-medium text-primary
              hover:bg-primary/10
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >
            View inventory

            <ArrowRight
              aria-hidden="true"
              className="size-4"
            />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}