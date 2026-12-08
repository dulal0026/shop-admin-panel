import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import { weeklyRevenue } from "@/data/dashboard";

export default function RevenueChart() {
  const maxRevenue = Math.max(
    1,
    ...weeklyRevenue.map((item) => item.amount)
  );

  const totalRevenue = weeklyRevenue.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Revenue Overview
        </CardTitle>

        <CardDescription>
          Revenue for the last seven days
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-heading font-bold tabular-nums">
          ৳{totalRevenue.toLocaleString("en-BD")}
        </p>

        <div
          className="
            mt-6 grid h-56
            grid-cols-7 gap-2 sm:gap-4
          "
        >
          {weeklyRevenue.map((item) => (
            <div
              key={item.day}
              className="
                flex min-w-0 flex-col
                items-center gap-2
              "
            >
              <div
                className="
                  flex min-h-0 w-full flex-1
                  items-end justify-center
                "
              >
                <div
                  role="img"
                  aria-label={
                    `${item.day}: ${item.amount} taka`
                  }
                  title={
                    `${item.day}: ৳${item.amount.toLocaleString("en-BD")}`
                  }
                  style={{
                    height:
                      `${(item.amount / maxRevenue) * 100}%`,
                  }}
                  className="
                    w-full max-w-12
                    rounded-t-md bg-primary
                    transition-opacity
                    hover:opacity-75
                  "
                />
              </div>

              <span className="text-xs text-muted-foreground">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}