"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { parseCatalogParams, serializeCatalogParams } from "@/lib/product-catalog-params";
import type { CatalogHistoryMode, ProductCatalogParams } from "@/types/product-catalog";

type Updater = (previous: ProductCatalogParams) => ProductCatalogParams;

export function useProductCatalogParams() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const catalog = useMemo(() => parseCatalogParams(new URLSearchParams(query)), [query]);

  const updateCatalog = useCallback((
    updater: Updater,
    mode: CatalogHistoryMode = "push",
    expectedQuery?: string,
  ) => {
    const url = new URL(window.location.href);
    const browserPath = url.pathname.replace(/\/+$/, "") || "/";
    if (!browserPath.endsWith(pathname)) return;
    const previousQuery = url.searchParams.toString();
    if (expectedQuery !== undefined && previousQuery !== expectedQuery) return;

    const previous = parseCatalogParams(url.searchParams);
    const nextQuery = serializeCatalogParams(updater(previous), url.searchParams).toString();
    if (nextQuery === previousQuery) return;

    const changed = nextQuery !== serializeCatalogParams(previous, url.searchParams).toString();
    url.search = nextQuery;
    if (mode === "replace" || !changed) window.history.replaceState(null, "", url.href);
    else window.history.pushState(null, "", url.href);
  }, [pathname]);

  const normalizeCatalog = useCallback((page: number) => {
    updateCatalog(
      (previous) => ({ ...previous, pagination: { ...previous.pagination, page } }),
      "replace",
      query,
    );
  }, [query, updateCatalog]);

  return { catalog, updateCatalog, normalizeCatalog };
}
