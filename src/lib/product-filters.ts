import { getProductStockStatus } from "./product-statistics";
import type { Product, ProductFilterValues, ProductStockFilter } from "@/types/product";

export const defaultProductFilters: Readonly<ProductFilterValues> = {
  search: "",
  category: "all",
  status: "all",
  stock: "all",
  minPrice: "",
  maxPrice: "",
};

export const productStockFilterLabels: Record<ProductStockFilter, string> = {
  all: "All stock statuses",
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

const categoryPrefix = "category:";

export function getCategoryFilterValue(category: string) {
  // Escape real category names that could collide with the sentinel or escaped names.
  return category === defaultProductFilters.category || category.startsWith(categoryPrefix)
    ? categoryPrefix + category
    : category;
}

export function getCategoryFilterLabel(value: string) {
  return value.startsWith(categoryPrefix) ? value.slice(categoryPrefix.length) : value;
}

export function getProductCategories(products: readonly Product[]) {
  return [...new Set(products.map(({ category }) => category))]
    .sort((left, right) => left.localeCompare(right));
}

type PriceFilters = Pick<ProductFilterValues, "minPrice" | "maxPrice">;
type PriceErrors = Partial<Record<keyof PriceFilters, string>>;

function parsePrice(value: string) {
  const input = value.trim();
  if (!input) return undefined;
  const isDecimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(input);
  return isDecimal ? Number(input) : NaN;
}

function validatePrice(price: number | undefined, label: "Minimum" | "Maximum") {
  if (price === undefined) return undefined;
  if (!Number.isFinite(price)) return `Enter a valid ${label.toLowerCase()} price.`;
  if (price < 0) return `${label} price must be zero or greater.`;
}

export function getPriceFilterError({ minPrice, maxPrice }: PriceFilters): PriceErrors | null {
  const min = parsePrice(minPrice);
  const max = parsePrice(maxPrice);
  const minError = validatePrice(min, "Minimum");
  const maxError = validatePrice(max, "Maximum");

  if (minError || maxError) return { minPrice: minError, maxPrice: maxError };
  if (min !== undefined && max !== undefined && max < min) {
    return { maxPrice: "Maximum price must be greater than or equal to minimum price." };
  }
  return null;
}

export function getActiveFilterKeys(filters: ProductFilterValues) {
  const keys = Object.keys(defaultProductFilters) as (keyof ProductFilterValues)[];
  return keys.filter((key) => {
    const defaultValue = defaultProductFilters[key];
    return defaultValue === "" ? filters[key].trim() !== "" : filters[key] !== defaultValue;
  });
}

export function filterProducts(products: readonly Product[], filters: ProductFilterValues) {
  const search = filters.search.trim().toLowerCase();
  const category = filters.category === "all" ? undefined : getCategoryFilterLabel(filters.category);
  const priceError = getPriceFilterError(filters);
  const min = priceError ? undefined : parsePrice(filters.minPrice);
  const max = priceError ? undefined : parsePrice(filters.maxPrice);

  return products.filter((product) => {
    if (search && ![product.name, product.sku, product.description]
      .some((value) => value?.toLowerCase().includes(search))) return false;
    if (category !== undefined && product.category !== category) return false;
    if (filters.status !== "all" && product.status !== filters.status) return false;
    if (filters.stock !== "all" && getProductStockStatus(product.stock, product.reorderLevel) !== filters.stock) {
      return false;
    }
    return (min === undefined || product.price >= min) &&
      (max === undefined || product.price <= max);
  });
}
