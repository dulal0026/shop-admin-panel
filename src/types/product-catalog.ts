import type { PaginationValues } from "./pagination";
import type { ProductFilterValues, ProductSortValues, ProductViewMode, TableDensity } from "./product";

export interface ProductCatalogParams {
  filters: ProductFilterValues;
  sort: ProductSortValues;
  pagination: PaginationValues;
  view: ProductViewMode;
  density: TableDensity;
  striped: boolean;
}

export type CatalogHistoryMode = "push" | "replace";
