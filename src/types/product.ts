export type ProductStatus = "active" | "inactive";
export type ProductViewMode = "grid" | "list";

export type SortDirection = "asc" | "desc";
export type ProductSortKey =
  | "name"
  | "sku"
  | "category"
  | "price"
  | "stock"
  | "status"
  | "createdAt"
  | "updatedAt";

export interface ProductSortValues {
  key: ProductSortKey;
  direction: SortDirection;
}

export type TableDensity = "comfortable" | "compact";

export type ProductStockFilter = "all" | "in-stock" | "low-stock" | "out-of-stock";
export type ProductStatusFilter = "all" | ProductStatus;

export interface ProductFilterValues {
  search: string;
  category: string;
  status: ProductStatusFilter;
  stock: ProductStockFilter;
  minPrice: string;
  maxPrice: string;
}

export interface ProductActionHandlers {
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
  onDuplicate: (product: Product) => void;
}

export interface ProductSelectionHandlers {
  selectedIds: ReadonlySet<number>;
  onSelectProduct: (id: number, checked: boolean) => void;
}

export interface ProductPageSelectionHandlers extends ProductSelectionHandlers {
  onSelectPage: (checked: boolean) => void;
}

export type ProductBulkAction = "activate" | "deactivate" | "delete";

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  reorderLevel: number;
  status: ProductStatus;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductFormData = Omit<
  Product,
  "id" | "createdAt" | "updatedAt"
>;

export interface ProductFormValues {
  name: string;
  sku: string;
  category: string;
  description: string;
  price: string;
  stock: string;
  reorderLevel: string;
  status: Product["status"];
  imageUrl: string;
}

export type ProductFormErrors = Partial<
  Record<keyof ProductFormValues, string>
>;
