
"use client";

import { useRef, useState } from "react";

import Link from "next/link";
import { Plus, RotateCcw } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ConfirmDialog from
  "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import PageJump from "@/components/ui/PageJump";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";

import { ProductCatalogLoading, ProductStorageWarning } from "./ProductCatalogFeedback";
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
import { useRowSelection } from "@/hooks/useRowSelection";
import { defaultPagination, pageSizeOptions, paginateItems } from "@/lib/pagination";
import {
  defaultProductFilters,
  filterProducts,
  getCategoryFilterValue,
  getPriceFilterError,
  getProductCategories,
} from "@/lib/product-filters";
import { defaultProductSort, getNextProductSort, sortProducts } from "@/lib/product-sorting";
import type { PaginationValues } from "@/types/pagination";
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
  const [viewMode, setViewMode] = useState<ProductViewMode>("list");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [filters, setFilters] = useState<ProductFilterValues>({ ...defaultProductFilters });
  const [sort, setSort] = useState<ProductSortValues>({ ...defaultProductSort });
  const [density, setDensity] = useState<TableDensity>("comfortable");
  const [striped, setStriped] = useState(false);
  const [pagination, setPagination] = useState<PaginationValues>({ ...defaultPagination });
  const [pendingDeleteIds, setPendingDeleteIds] = useState<number[]>([]);
  const selection = useRowSelection();
  const catalogHeadingRef = useRef<HTMLHeadingElement>(null);
  const restoreFocusAfterBulkDelete = useRef(false);
  const categories = getProductCategories(products);

  if (
    isReady &&
    filters.category !== defaultProductFilters.category &&
    !categories.some((category) => getCategoryFilterValue(category) === filters.category)
  ) {
    setFilters({ ...filters, category: defaultProductFilters.category });
    resetPage();
    clearFilterSelection();
  }

  function resetPage() {
    setPagination((current) => current.page === 1 ? current : { ...current, page: 1 });
  }

  function clearFilterSelection() {
    selection.clearSelection();
    if (pendingDeleteIds.length > 0) setPendingDeleteIds([]);
  }

  function handleFilterChange<K extends keyof ProductFilterValues>(key: K, value: ProductFilterValues[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
    resetPage();
    clearFilterSelection();
  }

  function handleRemoveFilter(key: keyof ProductFilterValues) {
    handleFilterChange(key, defaultProductFilters[key]);
  }

  function handleResetFilters() {
    setFilters({ ...defaultProductFilters });
    resetPage();
    clearFilterSelection();
  }

  function handleSort(key: ProductSortKey) {
    setSort((current) => getNextProductSort(current, key));
    resetPage();
  }

  function handleSortChange(nextSort: ProductSortValues) {
    setSort(nextSort);
    resetPage();
  }

  function handleResetSort() {
    setSort({ ...defaultProductSort });
    resetPage();
  }

  function handlePageSizeChange(pageSize: number) {
    if (pageSizeOptions.includes(pageSize)) setPagination({ page: 1, pageSize });
  }

  function runCatalogAction(action: () => void) {
    try {
      action();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to change the catalog.", "error");
    }
  }

  if (!isReady) {
    return (
      <div className="space-y-6">
        <PageHeader title="Products" description="Manage your product catalog." />
        <ProductCatalogLoading />
      </div>
    );
  }

  const productActions = {
    onDelete: setSelectedProduct,
    onToggleStatus: (product: Product) => runCatalogAction(() => toggleProductStatus(product.id)),
    onDuplicate: (product: Product) => runCatalogAction(() => duplicateProduct(product)),
  };
  const priceError = getPriceFilterError(filters);
  const filteredProducts = filterProducts(products, filters);
  const sortedProducts = sortProducts(filteredProducts, sort);
  const { items: paginatedProducts, meta: paginationMeta } = paginateItems(sortedProducts, pagination);
  const hasMatchingProducts = !priceError && paginationMeta.totalItems > 0;
  const isDefaultSort = sort.key === defaultProductSort.key && sort.direction === defaultProductSort.direction;
  const currentPageIds = paginatedProducts.map((product) => product.id);
  const matchingProductIds = priceError ? [] : filteredProducts.map((product) => product.id);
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
  const showMatchingSelection = hasMatchingProducts && paginationMeta.totalPages > 1 &&
    (pageSelection.allSelected || matchingSelection.allSelected);
  const selectionHandlers = {
    selectedIds: selection.selectedIds,
    onSelectProduct: selection.selectRow,
  };

  // Save the clamped page so a later catalog change can't bring back an old page request.
  if (!priceError && pagination.page !== paginationMeta.currentPage) {
    setPagination({ ...pagination, page: paginationMeta.currentPage });
  }

  function handlePageChange(page: number) {
    if (Number.isSafeInteger(page) && page >= 1 && page <= paginationMeta.totalPages) {
      setPagination((current) => ({ ...current, page }));
    }
  }

  function handleSelectPage(checked: boolean) {
    selection.selectRows(currentPageIds, checked);
  }

  function focusCatalogHeading() {
    catalogHeadingRef.current?.focus({ preventScroll: true });
  }

  function handleClearSelection() {
    focusCatalogHeading();
    selection.clearSelection();
  }

  function handleBulkStatus(status: ProductStatus) {
    const ids = [...selection.selectedIds].filter((id) => matchingIds.has(id));
    if (ids.length === 0) return;

    runCatalogAction(() => {
      bulkUpdateStatus(ids, status);
      handleClearSelection();
    });
  }

  function handleBulkDeleteRequest() {
    setPendingDeleteIds([...selection.selectedIds].filter((id) => matchingIds.has(id)));
  }

  function handleConfirmBulkDelete() {
    if (deletableIds.length === 0) return;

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
        <h2 ref={catalogHeadingRef} tabIndex={-1} className="text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          Product Catalog
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <ProductSortControl sort={sort} onChange={handleSortChange} />
          <Button variant="ghost" onClick={handleResetSort} disabled={isDefaultSort}>
            <RotateCcw aria-hidden="true" className="size-4" />
            Reset Sort
          </Button>
          <ProductViewToggle
            value={viewMode}
            onChange={setViewMode}
          />
        </div>
      </div>

      {viewMode === "list" && (
        <ProductTableSettings
          density={density}
          striped={striped}
          onDensityChange={setDensity}
          onStripedChange={setStriped}
        />
      )}

      {viewMode === "grid" && hasMatchingProducts && (
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <Checkbox
            checked={pageSelection.allSelected}
            indeterminate={pageSelection.someSelected}
            onChange={(event) => handleSelectPage(event.target.checked)}
          />
          Select current page
        </label>
      )}

      <ProductBulkActions
        selectedCount={hasMatchingProducts ? selection.selectedCount : 0}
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
                onClick={() => selection.selectRows(matchingProductIds, true)}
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
          if (selectedProduct) {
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
