import type {
  DashboardDateRange,
  DateRangeOption,
} from "@/types/dashboard";

export const DEFAULT_DATE_RANGE: DashboardDateRange =
  "30d";

export const dateRangeOptions: DateRangeOption[] = [
  {
    value: "7d",
    label: "Last 7 days",
  },
  {
    value: "30d",
    label: "Last 30 days",
  },
  {
    value: "90d",
    label: "Last 90 days",
  },
  {
    value: "365d",
    label: "Last 365 days",
  },
];

export const dateRangeDays: Record<
  DashboardDateRange,
  number
> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
  "365d": 365,
};