import { SquareCheck, X } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import Button from "./Button";

interface BulkActionToolbarProps {
  selectedCount: number;
  onClear: () => void;
  children: ReactNode;
}

export default function BulkActionToolbar({ selectedCount, onClear, children }: BulkActionToolbarProps) {
  const hasSelection = selectedCount > 0;

  return (
    <div className={cn(
      "text-sm font-medium",
      hasSelection
        ? "flex flex-col gap-3 rounded-card border border-primary/30 bg-primary/5 p-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between"
        : "sr-only",
    )}>
      <p role="status" aria-atomic="true" className="flex items-center gap-2 tabular-nums">
        <SquareCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />
        {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
      </p>

      {hasSelection && (
        <div className="flex flex-wrap items-center gap-2">
          {children}
          <Button variant="ghost" onClick={onClear}>
            <X aria-hidden="true" className="size-4" />
            Clear selection
          </Button>
        </div>
      )}
    </div>
  );
}
