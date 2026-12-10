import type { PaginatedResult, PaginationItem, PaginationValues } from "@/types/pagination";

export const defaultPagination: PaginationValues = {
  page: 1,
  pageSize: 10,
};

export const pageSizeOptions: readonly number[] = [5, 10, 20, 50, 100];

function clampPage(requestedPage: number, totalPages: number) {
  const page = Number.isSafeInteger(requestedPage) ? requestedPage : 1;
  return Math.min(Math.max(1, page), Math.max(1, totalPages));
}

export function paginateItems<T>(
  items: readonly T[],
  pagination: PaginationValues,
): PaginatedResult<T> {
  const pageSize = Number.isSafeInteger(pagination.pageSize) && pagination.pageSize > 0
    ? pagination.pageSize
    : defaultPagination.pageSize;
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = clampPage(pagination.page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  return {
    items: items.slice(startIndex, endIndex),
    meta: {
      currentPage,
      pageSize,
      totalItems,
      totalPages,
      startItem: totalItems === 0 ? 0 : startIndex + 1,
      endItem: endIndex,
      hasPreviousPage: currentPage > 1,
      hasNextPage: currentPage < totalPages,
    },
  };
}

export function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  if (!Number.isSafeInteger(totalPages) || totalPages < 1) return [];
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);

  const page = clampPage(currentPage, totalPages);
  if (page <= 4) return [1, 2, 3, 4, 5, "end-ellipsis", totalPages];
  if (page >= totalPages - 3) {
    return [1, "start-ellipsis", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "start-ellipsis", page - 1, page, page + 1, "end-ellipsis", totalPages];
}
