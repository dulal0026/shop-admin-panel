import type { Product } from "@/types/product";

import { normalizeSku } from "./product-validation";

const storageKey = "tree-shop-products-v1";

export interface ProductStorage {
  products: Product[];
  nextId: number;
}

interface StorageLoadResult {
  catalog: ProductStorage | null;
  error: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isDate(value: unknown): value is string {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    value.id > 0 &&
    typeof value.sku === "string" && value.sku.trim().length > 0 &&
    typeof value.name === "string" && value.name.trim().length > 0 &&
    typeof value.category === "string" && value.category.trim().length > 0 &&
    typeof value.description === "string" &&
    typeof value.price === "number" && Number.isFinite(value.price) && value.price > 0 &&
    isNonNegativeInteger(value.stock) &&
    isNonNegativeInteger(value.reorderLevel) &&
    (value.status === "active" || value.status === "inactive") &&
    (value.imageUrl === undefined || (
      typeof value.imageUrl === "string" &&
      (/^\/(?!\/)/.test(value.imageUrl) || /^data:image\/(jpeg|png|webp);base64,[a-z\d+/]+=*$/i.test(value.imageUrl))
    )) &&
    isDate(value.createdAt) &&
    isDate(value.updatedAt)
  );
}

function isCatalog(value: unknown): value is ProductStorage {
  if (!isRecord(value) || !Array.isArray(value.products)) return false;
  const { nextId } = value;
  if (typeof nextId !== "number" || !Number.isSafeInteger(nextId) || nextId < 1) {
    return false;
  }

  const ids = new Set<number>();
  const skus = new Set<string>();
  for (const product of value.products) {
    if (!isProduct(product) || product.id >= nextId) return false;
    const sku = normalizeSku(product.sku);
    if (ids.has(product.id) || skus.has(sku)) return false;
    ids.add(product.id);
    skus.add(sku);
  }

  return true;
}

export function loadProductStorage(): StorageLoadResult {
  let stored: string | null;
  try {
    stored = window.localStorage.getItem(storageKey);
  } catch {
    return {
      catalog: null,
      error: "Browser storage could not be read. Showing the sample catalog.",
    };
  }

  if (stored === null) return { catalog: null, error: null };

  try {
    const catalog: unknown = JSON.parse(stored);
    if (isCatalog(catalog)) return { catalog, error: null };
  } catch {
    // Malformed JSON uses the same fallback as an invalid catalog.
  }

  return {
    catalog: null,
    error: "The saved catalog is invalid. Showing the sample catalog.",
  };
}

export function saveProductStorage(catalog: ProductStorage): string | null {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(catalog));
    return null;
  } catch (error) {
    const details = error instanceof DOMException && error.name === "QuotaExceededError"
      ? "Browser storage is full. Remove some images or replace them with smaller files."
      : "Browser storage could not save the catalog. Check whether site storage is enabled.";

    return `${details} Unsaved catalog changes may be lost when you refresh or close this page.`;
  }
}

export function clearProductStorage(): string | null {
  try {
    window.localStorage.removeItem(storageKey);
    return null;
  } catch {
    return "Browser storage could not clear the saved catalog.";
  }
}
