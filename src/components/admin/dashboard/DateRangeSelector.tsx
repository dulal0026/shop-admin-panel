"use client";

import {
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import { dateRangeOptions } from "@/config/dashboard";

import type {
  DashboardDateRange,
} from "@/types/dashboard";

interface DateRangeSelectorProps {
  value: DashboardDateRange;
  onChange: (value: DashboardDateRange) => void;
  disabled?: boolean;
}

export default function DateRangeSelector({
  value,
  onChange,
  disabled = false,
}: DateRangeSelectorProps) {
  return (
    <div className="relative w-full sm:w-48">
      <CalendarDays
        aria-hidden="true"
        className="
          pointer-events-none
          absolute top-1/2 left-3
          size-4 -translate-y-1/2
          text-muted-foreground
        "
      />

      <select
        aria-label="Dashboard date range"
        value={value}
        disabled={disabled}
        onChange={(event) => {
          const selected = dateRangeOptions.find(
            (option) =>
              option.value === event.target.value
          );

          if (selected) {
            onChange(selected.value);
          }
        }}
        className="
          h-control w-full
          appearance-none
          rounded-input border border-input
          bg-card pr-9 pl-10
          text-sm font-medium text-foreground
          transition-colors
          hover:border-primary
          focus-visible:outline-2
          focus-visible:outline-ring
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {dateRangeOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="
          pointer-events-none
          absolute top-1/2 right-3
          size-4 -translate-y-1/2
          text-muted-foreground
        "
      />
    </div>
  );
}