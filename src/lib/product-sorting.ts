import type { Product, ProductSortKey, ProductSortValues } from "@/types/product";

export const defaultProductSort: ProductSortValues = {
  key: "name",
  direction: "asc",
};

const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

export function compareProducts(left: Product, right: Product, { key, direction }: ProductSortValues) {
  let primary: number;

  switch (key) {
    case "price":
    case "stock":
      primary = left[key] - right[key];
      break;
    case "createdAt":
    case "updatedAt": {
      const leftTime = typeof left[key] === "string" ? Date.parse(left[key]) : NaN;
      const rightTime = typeof right[key] === "string" ? Date.parse(right[key]) : NaN;
      const leftValid = Number.isFinite(leftTime);
      const rightValid = Number.isFinite(rightTime);

      // Missing or invalid dates stay last regardless of sort direction.
      if (leftValid !== rightValid) return leftValid ? -1 : 1;
      primary = leftValid ? leftTime - rightTime : 0;
      break;
    }
    default:
      primary = collator.compare(left[key], right[key]);
  }

  if (primary === 0) return left.id - right.id;
  return direction === "asc" ? primary : -primary;
}

export function sortProducts(products: readonly Product[], sort: ProductSortValues) {
  return [...products].sort((left, right) => compareProducts(left, right, sort));
}

export function getNextProductSort(current: ProductSortValues, key: ProductSortKey): ProductSortValues {
  return { key, direction: current.key === key && current.direction === "asc" ? "desc" : "asc" };
}
