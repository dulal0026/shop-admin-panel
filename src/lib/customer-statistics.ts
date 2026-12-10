import type { Customer } from "@/types/customer";
import { parseUtcDate } from "./formatters";

export interface CustomerStatistics {
  total: number;
  active: number;
  inactive: number;
  newThisMonth: number;
}

export function getCustomerStatistics(
  customers: readonly Customer[],
  now: Date = new Date(),
): CustomerStatistics {
  const statistics: CustomerStatistics = {
    total: customers.length,
    active: 0,
    inactive: 0,
    newThisMonth: 0,
  };
  const currentTime = now.getTime();
  const monthStart = new Date(currentTime);
  monthStart.setUTCDate(1);
  monthStart.setUTCHours(0, 0, 0, 0);
  const monthStartTime = monthStart.getTime();

  for (const customer of customers) {
    if (customer.status === "active") statistics.active++;
    else statistics.inactive++;

    const registeredAt = parseUtcDate(customer.createdAt);
    if (registeredAt >= monthStartTime && registeredAt <= currentTime) {
      statistics.newThisMonth++;
    }
  }

  return statistics;
}
