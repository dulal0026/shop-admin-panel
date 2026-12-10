import type { ProductCatalogParams } from "@/types/product-catalog";

import { defaultPagination, pageSizeOptions } from "./pagination";
import { defaultProductFilters, productStockFilterLabels } from "./product-filters";
import { defaultProductSort } from "./product-sorting";
import type { ProductSortKey, ProductStockFilter } from "@/types/product";

export const defaultCatalogParams: ProductCatalogParams = {
  filters: { ...defaultProductFilters },
  sort: { ...defaultProductSort },
  pagination: { ...defaultPagination },
  view: "list",
  density: "comfortable",
  striped: false,
};

const sortKeys: readonly ProductSortKey[] = [
  "name", "sku", "category", "price", "stock", "status", "createdAt", "updatedAt",
];
const stockOptions = Object.keys(productStockFilterLabels) as ProductStockFilter[];

export function readOption<T extends string>(value: string | null, options: readonly T[], fallback: T): T {
  return options.find((option) => option === value) ?? fallback;
}

export function readPositiveInteger(value: string | null, fallback: number) {
  if (value === null || !/^\d+$/.test(value)) return fallback;
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

export function readPageSize(value: string | null) {
  const size = readPositiveInteger(value, defaultPagination.pageSize);
  return pageSizeOptions.includes(size) ? size : defaultPagination.pageSize;
}

export function parseCatalogParams(params: Pick<URLSearchParams, "get">): ProductCatalogParams {
  const defaults = defaultCatalogParams;
  return {
    filters: {
      search: params.get("search") ?? defaults.filters.search,
      category: params.get("category") ?? defaults.filters.category,
      status: readOption(params.get("status"), ["all", "active", "inactive"], defaults.filters.status),
      stock: readOption(params.get("stock"), stockOptions, defaults.filters.stock),
      minPrice: params.get("minPrice") ?? defaults.filters.minPrice,
      maxPrice: params.get("maxPrice") ?? defaults.filters.maxPrice,
    },
    sort: {
      key: readOption(params.get("sort"), sortKeys, defaults.sort.key),
      direction: readOption(params.get("direction"), ["asc", "desc"], defaults.sort.direction),
    },
    pagination: {
      page: readPositiveInteger(params.get("page"), defaults.pagination.page),
      pageSize: readPageSize(params.get("pageSize")),
    },
    view: readOption(params.get("view"), ["list", "grid"], defaults.view),
    density: readOption(params.get("density"), ["comfortable", "compact"], defaults.density),
    striped: params.get("striped") === "true",
  };
}

function catalogEntries(state: ProductCatalogParams) {
  return {
    ...state.filters,
    sort: state.sort.key,
    direction: state.sort.direction,
    page: state.pagination.page,
    pageSize: state.pagination.pageSize,
    view: state.view,
    density: state.density,
    striped: state.striped,
  };
}

export function serializeCatalogParams(
  state: ProductCatalogParams,
  existingParams = new URLSearchParams(),
): URLSearchParams {
  const params = new URLSearchParams(existingParams);
  const values = catalogEntries(state);
  const defaults = catalogEntries(defaultCatalogParams);
  for (const key of Object.keys(defaults) as (keyof typeof defaults)[]) {
    params.delete(key);
    if (values[key] !== defaults[key]) params.append(key, String(values[key]));
  }
  return params;
}
