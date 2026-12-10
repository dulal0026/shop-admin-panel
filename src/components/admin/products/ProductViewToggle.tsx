"use client";

import {
  LayoutGrid,
  List,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  ProductViewMode,
} from "@/types/product";

interface ProductViewToggleProps {
  value: ProductViewMode;
  onChange: (value: ProductViewMode) => void;
}

const viewOptions = [
  {
    value: "grid",
    label: "Grid view",
    icon: LayoutGrid,
  },
  {
    value: "list",
    label: "List view",
    icon: List,
  },
] as const;

export default function ProductViewToggle({
  value,
  onChange,
}: ProductViewToggleProps) {
  return (
    <div
      role="group"
      aria-label="Product display mode"
      className="
        inline-flex items-center gap-1
        rounded-button border border-border
        bg-muted p-1
      "
    >
      {viewOptions.map((option) => {
        const Icon = option.icon;

        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-9 items-center",
              "justify-center gap-2 rounded-md px-3",
              "cursor-pointer text-sm font-medium",
              "transition-colors",
              "focus-visible:outline-2",
              "focus-visible:outline-ring",

              isActive
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon
              aria-hidden="true"
              className="size-4"
            />

            <span className="hidden sm:inline">
              {option.value === "grid"
                ? "Grid"
                : "List"}
            </span>
          </button>
        );
      })}
    </div>
  );
}