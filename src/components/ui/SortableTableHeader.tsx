import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface SortableTableHeaderProps<K extends string> {
  label: string;
  sortKey: K;
  currentSort: { key: K; direction: "asc" | "desc" };
  onSort: (key: K) => void;
  align?: "left" | "right" | "center";
  className?: string;
}

const alignment = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
};

export default function SortableTableHeader<K extends string>({
  label,
  sortKey,
  currentSort,
  onSort,
  align = "left",
  className,
}: SortableTableHeaderProps<K>) {
  const isActive = currentSort.key === sortKey;
  const isAscending = currentSort.direction === "asc";
  const Icon = isActive ? (isAscending ? ArrowUp : ArrowDown) : ArrowUpDown;
  const direction = isActive && isAscending ? "descending" : "ascending";

  return (
    <th
      scope="col"
      aria-sort={isActive ? (isAscending ? "ascending" : "descending") : undefined}
      className={cn("whitespace-nowrap", alignment[align], className)}
    >
      <button
        type="button"
        aria-label={`Sort by ${label}, ${direction}`}
        onClick={() => onSort(sortKey)}
        className={cn(
          "inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-button font-medium",
          "transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
          isActive ? "text-primary" : "text-muted-foreground",
        )}
      >
        {label}
        <Icon aria-hidden="true" className="size-4 shrink-0" />
      </button>
    </th>
  );
}
