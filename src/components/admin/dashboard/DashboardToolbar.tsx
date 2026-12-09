"use client";

import { RotateCcw } from "lucide-react";

import Button from "@/components/ui/Button";

import DateRangeSelector from "./DateRangeSelector";

import { DEFAULT_DATE_RANGE } from "@/config/dashboard";

import type {
  DashboardDateRange,
} from "@/types/dashboard";

interface DashboardToolbarProps {
  selectedRange: DashboardDateRange;
  onRangeChange: (
    value: DashboardDateRange
  ) => void;
}

export default function DashboardToolbar({
  selectedRange,
  onRangeChange,
}: DashboardToolbarProps) {
  const isDefaultRange =
    selectedRange === DEFAULT_DATE_RANGE;

  return (
    <div
      className="
        flex w-full flex-col gap-3
        sm:w-auto sm:flex-row sm:items-center
      "
    >
      <DateRangeSelector
        value={selectedRange}
        onChange={onRangeChange}
      />

      <Button
        variant="outline"
        disabled={isDefaultRange}
        onClick={() =>
          onRangeChange(DEFAULT_DATE_RANGE)
        }
      >
        <RotateCcw
          aria-hidden="true"
          className="size-4"
        />

        Reset
      </Button>
    </div>
  );
}