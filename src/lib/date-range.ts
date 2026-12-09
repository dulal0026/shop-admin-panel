import { dateRangeDays } from "@/config/dashboard";

import type {
  DashboardDateRange,
} from "@/types/dashboard";

export function getDateRange(
  range: DashboardDateRange
) {
  const endDate = new Date();

  const startDate = new Date(endDate);

  startDate.setDate(
    startDate.getDate() -
      (dateRangeDays[range] - 1)
  );

  startDate.setHours(0, 0, 0, 0);

  const endExclusive = new Date(endDate);

  endExclusive.setDate(
    endExclusive.getDate() + 1
  );

  endExclusive.setHours(0, 0, 0, 0);

  return {
    startDate,
    endDate,
    endExclusive,
  };
}