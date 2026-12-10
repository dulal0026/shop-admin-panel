
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Link from "next/link";
import { Link2, Plus, RotateCcw } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ConfirmDialog from
  "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import PageJump from "@/components/ui/PageJump";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";

import { ProductStorageWarning } from "./ProductCatalogFeedback";
import ProductCatalogSkeleton from "./ProductCatalogSkeleton";
import ProductStats from "./ProductStats";
import ProductTable from "./ProductTable";
import ProductGrid from "./ProductGrid";
import ProductViewToggle from "./ProductViewToggle";
import ProductFilters from "./ProductFilters";
import ProductFilterChips from "./ProductFilterChips";
import ProductQuickFilters from "./ProductQuickFilters";
import ProductSearchEmpty from "./ProductSearchEmpty";
import ProductSortControl from "./ProductSortControl";
import ProductTableSettings from "./ProductTableSettings";
import ProductBulkActions from "./ProductBulkActions";
import { useProducts } from "@/context/ProductContext";
import { useToast } from "@/context/ToastContext";
import { useCatalogSearch } from "@/hooks/useCatalogSearch";
import { useProductCatalogParams } from "@/hooks/useProductCatalogParams";
import { useRowSelection } from "@/hooks/useRowSelection";
import { pageSizeOptions, paginateItems } from "@/lib/pagination";
import { defaultCatalogParams, parseCatalogParams } from "@/lib/product-catalog-params";
import {
  defaultProductFilters,
  filterProducts,
  getPriceFilterError,
  getProductCategories,
} from "@/lib/product-filters";
import { defaultProductSort, getNextProductSort, sortProducts } from "@/lib/product-sorting";
import type {
  Product,
  ProductFilterValues,
  ProductSortKey,
  ProductSortValues,
  ProductStatus,
  ProductViewMode,
  TableDensity,
} from "@/types/product";


export default function ProductsView() {

  const {
    products,
    isReady,
    storageError,
    deleteProduct,
    toggleProductStatus,
    duplicateProduct,
    bulkUpdateStatus,
    bulkDeleteProducts,
    resetProducts,
  } = useProducts();
  const { showToast } = useToast();
  const { catalog, updateCatalog, normalizeCatalog } = useProductCatalogParams();
  const { filters, sort, pagination, view: viewMode, density, striped } = catalog;
  const commitSearch = useCallback((search: string) => {
    updateCatalog((previous) => ({
      ...previous,
      filters: { ...previous.filters, search },
      pagination: { ...previous.pagination, page: 1 },
    }), "replace");
  }, [updateCatalog]);
  const search = useCatalogSearch(filters.search, commitSearch);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<number[]>([]);
  const selection = useRowSelection();
  const catalogHeadingRef = useRef<HTMLHeadingElement>(null);
  const restoreFocusAfterBulkDelete = useRef(false);
  const filterKey = JSON.stringify(filters);
  const [selectionFilterKey, setSelectionFilterKey] = useState(filterKey);

  function clearFilterSelection() {
    selection.clearSelection();
    if (pendingDeleteIds.length > 0) setPendingDeleteIds([]);
    if (selectedProduct) setSelectedProduct(null);
  }

  if (selectionFilterKey !== filterKey) {
    setSelectionFilterKey(filterKey);
    clearFilterSelection();
  }

  function handleFilterChange<K extends keyof ProductFilterValues>(key: K, value: ProductFilterValues[K]) {
    clearFilterSelection();
    if (key === "search") {
      if (value) search.change(value);
      else {
        search.reset("");
        commitSearch("");
      }
      return;
    }

    search.cancel();
    updateCatalog((previous) => ({
      ...previous,
      filters: { ...previous.filters, [key]: value },
      pagination: { ...previous.pagination, page: 1 },
    }), key === "minPrice" || key === "maxPrice" ? "replace" : "push");
  }

  function handleRemoveFilter(key: keyof ProductFilterValues) {
    handleFilterChange(key, defaultProductFilters[key]);
  }

  function handleResetFilters() {
    search.reset("");
    clearFilterSelection();
    updateCatalog((previous) => ({
      ...previous,
      filters: { ...defaultProductFilters },
      pagination: { ...previous.pagination, page: 1 },
    }));
  }

  function handleSort(key: ProductSortKey) {
    handleSortChange((current) => getNextProductSort(current, key));
  }

  function handleSortChange(nextSort: ProductSortValues | ((current: ProductSortValues) => ProductSortValues)) {
    search.cancel();
    updateCatalog((previous) => ({
      ...previous,
      sort: typeof nextSort === "function" ? nextSort(previous.sort) : nextSort,
      pagination: { ...previous.pagination, page: 1 },
    }));
  }

  function handleResetSort() {
    handleSortChange({ ...defaultProductSort });
  }

  function handlePageSizeChange(pageSize: number) {
    if (!pageSizeOptions.includes(pageSize)) return;
    search.cancel();
    updateCatalog((previous) => ({ ...previous, pagination: { page: 1, pageSize } }));
  }

  function handleViewChange(view: ProductViewMode) {
    search.cancel();
    updateCatalog((previous) => ({ ...previous, view }));
  }

  function handleDensityChange(density: TableDensity) {
    search.cancel();
    updateCatalog((previous) => ({ ...previous, density }));
  }

  function handleStripedChange(striped: boolean) {
    search.cancel();
    updateCatalog((previous) => ({ ...previous, striped }));
  }

  function handleResetView() {
    search.reset("");
    clearFilterSelection();
    updateCatalog(() => defaultCatalogParams);
  }

  async function handleCopyCatalogLink() {
    if (search.pending || search.isPending()) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(window.location.href);
      showToast("Catalog link copied.", "success");
    } catch {
      showToast("Unable to copy the catalog link.", "error");
    }
  }

  function runCatalogAction(action: () => void) {
    try {
      action();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to change the catalog.", "error");
    }
  }

  const priceError = getPriceFilterError(filters);
  const filteredProducts = isReady ? filterProducts(products, filters) : [];
  const sortedProducts = sortProducts(filteredProducts, sort);
  const { items: paginatedProducts, meta: paginationMeta } = paginateItems(sortedProducts, pagination);
  const canonicalPage = priceError ? pagination.page : paginationMeta.currentPage;

  useEffect(() => {
    if (isReady) normalizeCatalog(canonicalPage);
  }, [isReady, normalizeCatalog, canonicalPage]);

  if (!isReady) return <ProductCatalogSkeleton />;

  const categories = getProductCategories(products);
  const productActions = {
    onDelete: (product: Product) => {
      if (canUseSelection()) setSelectedProduct(product);
    },
    onToggleStatus: (product: Product) => {
      if (canUseSelection()) runCatalogAction(() => toggleProductStatus(product.id));
    },
    onDuplicate: (product: Product) => {
      if (canUseSelection()) runCatalogAction(() => duplicateProduct(product));
    },
  };
  const hasMatchingProducts = !priceError && paginationMeta.totalItems > 0;
  const isDefaultSort = sort.key === defaultProductSort.key && sort.direction === defaultProductSort.direction;
  const currentPageIds = paginatedProducts.map((product) => product.id);
  const matchingProductIds = priceError || search.pending ? [] : filteredProducts.map((product) => product.id);
  const matchingIds = new Set(matchingProductIds);

  if ([...selection.selectedIds].some((id) => !matchingIds.has(id))) {
    selection.reconcileSelection(matchingIds);
  }

  // Narrow a pending confirmation if a target disappears or stops matching filters.
  const deletableIds = pendingDeleteIds.filter((id) => matchingIds.has(id));
  if (deletableIds.length !== pendingDeleteIds.length) setPendingDeleteIds(deletableIds);

  const pageSelection = selection.getRowSelectionState(currentPageIds);
  const matchingSelection = selection.getRowSelectionState(matchingProductIds);
  const selectedOnOtherPages = selection.selectedCount - pageSelection.selectedCount;
  const showMatchingSelection = hasMatchingProducts && !search.pending && paginationMeta.totalPages > 1 &&
    (pageSelection.allSelected || matchingSelection.allSelected);
  const selectionHandlers = {
    selectedIds: selection.selectedIds,
    selectionDisabled: search.pending,
    onSelectProduct: (id: number, checked: boolean) => {
      if (canUseSelection()) selection.selectRow(id, checked);
    },
  };

  function canUseSelection() {
    if (search.pending || search.isPending()) return false;
    const currentFilters = parseCatalogParams(new URLSearchParams(window.location.search)).filters;
    return JSON.stringify(currentFilters) === filterKey;
  }

  function handlePageChange(page: number) {
    if (Number.isSafeInteger(page) && page >= 1 && page <= paginationMeta.totalPages) {
      search.cancel();
      updateCatalog((previous) => ({
        ...previous,
        pagination: { ...previous.pagination, page },
      }));
    }
  }

  function handleSelectPage(checked: boolean) {
    if (canUseSelection()) selection.selectRows(currentPageIds, checked);
  }

  function focusCatalogHeading() {
    catalogHeadingRef.current?.focus({ preventScroll: true });
  }

  function handleClearSelection() {
    focusCatalogHeading();
    selection.clearSelection();
  }

  function handleBulkStatus(status: ProductStatus) {
    if (!canUseSelection()) return;
    const ids = [...selection.selectedIds].filter((id) => matchingIds.has(id));
    if (ids.length === 0) return;

    runCatalogAction(() => {
      bulkUpdateStatus(ids, status);
      handleClearSelection();
    });
  }

  function handleBulkDeleteRequest() {
    if (canUseSelection()) {
      setPendingDeleteIds([...selection.selectedIds].filter((id) => matchingIds.has(id)));
    }
  }

  function handleConfirmBulkDelete() {
    if (deletableIds.length === 0 || !canUseSelection()) return;

    runCatalogAction(() => {
      bulkDeleteProducts(deletableIds);
      restoreFocusAfterBulkDelete.current = true;
      selection.clearSelection();
    });
    setPendingDeleteIds([]);
  }

  function handleBulkDialogClose() {
    if (!restoreFocusAfterBulkDelete.current) return;
    restoreFocusAfterBulkDelete.current = false;
    focusCatalogHeading();
  }

  let resultMessage: string;
  let results;
  if (priceError) {
    resultMessage = "Correct the price range to see matching products.";
    results = null;
  } else if (products.length > 0 && paginationMeta.totalItems === 0) {
    resultMessage = "No matching products.";
    results = <ProductSearchEmpty onReset={handleResetFilters} />;
  } else {
    resultMessage = hasMatchingProducts
      ? `Showing ${paginationMeta.startItem}–${paginationMeta.endItem} of ${paginationMeta.totalItems} products`
      : "The product catalog is empty.";
    results = viewMode === "grid" ? (
      <ProductGrid products={paginatedProducts} {...productActions} {...selectionHandlers} />
    ) : (
      <ProductTable
        products={paginatedProducts}
        sort={sort}
        onSort={handleSort}
        density={density}
        striped={striped}
        onSelectPage={handleSelectPage}
        {...productActions}
        {...selectionHandlers}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
        actions={
          <>
            <Button variant="outline" onClick={() => setIsResetOpen(true)}>
              <RotateCcw aria-hidden="true" className="size-4" />
              Reset Catalog
            </Button>
            <Link
              href="/admin/products/create"
              className="
                inline-flex h-control items-center justify-center gap-2
                rounded-button bg-primary px-4 text-sm font-medium text-primary-foreground
                motion-safe:transition-colors hover:bg-primary-hover
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring
              "
            >
              <Plus aria-hidden="true" className="size-5" />
              Add Product
            </Link>
          </>
        }
      />

      <ProductStorageWarning error={storageError} />

      {/* Product Statistics */}

      <ProductStats products={products} />

      <ProductQuickFilters
        products={products}
        value={filters.stock}
        onChange={(value) => handleFilterChange("stock", value)}
      />

      <ProductFilters
        filters={filters}
        searchDraft={search.draft}
        categories={categories}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      <ProductFilterChips filters={filters} onRemove={handleRemoveFilter} onReset={handleResetFilters} />

      <div
        className="
          flex flex-wrap items-end justify-between gap-3
        "
      >
        <div>
          <h2 ref={catalogHeadingRef} tabIndex={-1} className="text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            Product Catalog
          </h2>
          {!priceError && (
            <p className="text-sm text-muted-foreground tabular-nums">
              {filteredProducts.length} matching {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <ProductSortControl
            sort={sort}
            onChange={handleSortChange}
            onToggleDirection={() => handleSortChange((current) => getNextProductSort(current, current.key))}
          />
          <Button variant="ghost" onClick={handleResetSort} disabled={isDefaultSort}>
            <RotateCcw aria-hidden="true" className="size-4" />
            Reset Sort
          </Button>
          <ProductViewToggle
            value={viewMode}
            onChange={handleViewChange}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={handleResetView}>
          <RotateCcw aria-hidden="true" className="size-4" />
          Reset View
        </Button>
        <Button variant="outline" onClick={handleCopyCatalogLink} disabled={search.pending}>
          <Link2 aria-hidden="true" className="size-4" />
          Copy Catalog Link
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {search.pending ? "Updating search…" : ""}
        </p>
      </div>

      {viewMode === "list" && (
        <ProductTableSettings
          density={density}
          striped={striped}
          onDensityChange={handleDensityChange}
          onStripedChange={handleStripedChange}
        />
      )}

      {viewMode === "grid" && hasMatchingProducts && (
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <Checkbox
            checked={pageSelection.allSelected}
            indeterminate={pageSelection.someSelected}
            disabled={search.pending}
            onChange={(event) => handleSelectPage(event.target.checked)}
          />
          Select current page
        </label>
      )}

      <ProductBulkActions
        selectedCount={hasMatchingProducts && !search.pending ? selection.selectedCount : 0}
        onActivate={() => handleBulkStatus("active")}
        onDeactivate={() => handleBulkStatus("inactive")}
        onDelete={handleBulkDeleteRequest}
        onClear={handleClearSelection}
      />

      {showMatchingSelection && (
        <div className="flex flex-wrap items-center gap-2 rounded-button bg-primary/5 px-3 py-2 text-sm text-foreground">
          {matchingSelection.allSelected ? (
            <p>All {matchingProductIds.length} matching products are selected.</p>
          ) : (
            <>
              <p>All {currentPageIds.length} products on this page are selected.</p>
              <Button
                variant="ghost"
                className="h-auto min-h-11 px-2 text-primary hover:text-primary hover:underline"
                onClick={() => {
                  if (canUseSelection()) selection.selectRows(matchingProductIds, true);
                }}
              >
                Select all {matchingProductIds.length} matching products
              </Button>
            </>
          )}
        </div>
      )}

      {selectedOnOtherPages > 0 && !matchingSelection.allSelected && (
        <p className="text-sm text-muted-foreground">Bulk actions include {selectedOnOtherPages} selected on other pages.</p>
      )}

      {results}

      <footer
        className={hasMatchingProducts
          ? "flex flex-col gap-4 rounded-card border border-border bg-card p-4 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between"
          : priceError ? undefined : "sr-only"}
      >
        <p role="status" aria-atomic="true" className="text-sm text-muted-foreground tabular-nums">
          {resultMessage}
        </p>

        {hasMatchingProducts && (
          <>
            <Pagination meta={paginationMeta} onPageChange={handlePageChange} />
            <div className="flex flex-wrap items-start gap-4">
              <PageSizeSelect value={paginationMeta.pageSize} onChange={handlePageSizeChange} />
              <PageJump
                currentPage={paginationMeta.currentPage}
                totalPages={paginationMeta.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}
      </footer>

      {/* Delete Confirmation */}

      <ConfirmDialog
        isOpen={selectedProduct !== null}
        title="Delete Product?"
        description={
          `Are you sure you want to delete ` +
          `${selectedProduct?.name ?? "this product"}? ` +
          `This action cannot be undone.`
        }
        warning={
          selectedProduct && selectedProduct.stock > 0
            ? `This product currently has ${selectedProduct.stock} units in stock.`
            : undefined
        }
        confirmLabel="Delete Product"
        cancelLabel="Cancel"
        onConfirm={() => {
          if (selectedProduct && canUseSelection()) {
            runCatalogAction(() => deleteProduct(selectedProduct.id));
            setSelectedProduct(null);
          }
        }}
        onCancel={() => setSelectedProduct(null)}
      />

      <ConfirmDialog
        isOpen={deletableIds.length > 0}
        title="Delete selected products?"
        description={`Delete ${deletableIds.length} selected ${deletableIds.length === 1 ? "product" : "products"}? This includes selections from other pages and cannot be undone.`}
        warning="The selected products and their stock information will be removed from the local catalog."
        confirmLabel={deletableIds.length === 1 ? "Delete Product" : "Delete Products"}
        onConfirm={handleConfirmBulkDelete}
        onCancel={() => setPendingDeleteIds([])}
        onAfterClose={handleBulkDialogClose}
      />

      <ConfirmDialog
        isOpen={isResetOpen}
        title="Reset Product Catalog?"
        description="Resetting replaces your current catalog and all locally saved product data with the original sample products. This action cannot be undone."
        confirmLabel="Reset Catalog"
        onConfirm={() => {
          runCatalogAction(() => {
            search.cancel();
            resetProducts();
            clearFilterSelection();
          });
          setIsResetOpen(false);
        }}
        onCancel={() => setIsResetOpen(false)}
      />
    </div>
  );
}
