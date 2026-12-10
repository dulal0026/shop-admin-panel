import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import { getPaginationItems } from "@/lib/pagination";
import { cn } from "@/lib/utils";
import type { PaginationMeta } from "@/types/pagination";

import Button from "./Button";

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  className?: string;
}

export default function Pagination({ meta, onPageChange, className }: PaginationProps) {
  const { currentPage, totalPages, hasPreviousPage, hasNextPage } = meta;
  if (totalPages <= 1) return null;

  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages && page !== currentPage) onPageChange(page);
  }

  return (
    <nav aria-label="Pagination" className={cn("flex flex-wrap items-center justify-center gap-1", className)}>
      <Button
        size="icon"
        variant="outline"
        aria-label="First page"
        disabled={!hasPreviousPage}
        onClick={() => goToPage(1)}
        className="hidden sm:inline-flex"
      >
        <ChevronsLeft aria-hidden="true" className="size-5" />
      </Button>
      <Button
        size="icon"
        variant="outline"
        aria-label="Previous page"
        disabled={!hasPreviousPage}
        onClick={() => goToPage(currentPage - 1)}
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </Button>

      <span className="px-2 text-sm whitespace-nowrap tabular-nums lg:hidden">
        Page {currentPage} of {totalPages}
      </span>
      <div className="hidden flex-wrap items-center justify-center gap-1 lg:flex">
        {getPaginationItems(currentPage, totalPages).map((item) => {
          if (typeof item !== "number") {
            return <span key={item} aria-hidden="true" className="px-2 text-muted-foreground">…</span>;
          }

          const isCurrent = item === currentPage;
          return (
            <Button
              key={item}
              variant={isCurrent ? "primary" : "ghost"}
              aria-label={`Page ${item}`}
              aria-current={isCurrent ? "page" : undefined}
              className={cn("min-w-11 px-2 tabular-nums", isCurrent && "font-semibold underline underline-offset-4")}
              onClick={() => goToPage(item)}
            >
              {item}
            </Button>
          );
        })}
      </div>

      <Button
        size="icon"
        variant="outline"
        aria-label="Next page"
        disabled={!hasNextPage}
        onClick={() => goToPage(currentPage + 1)}
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </Button>
      <Button
        size="icon"
        variant="outline"
        aria-label="Last page"
        disabled={!hasNextPage}
        onClick={() => goToPage(totalPages)}
        className="hidden sm:inline-flex"
      >
        <ChevronsRight aria-hidden="true" className="size-5" />
      </Button>
    </nav>
  );
}
