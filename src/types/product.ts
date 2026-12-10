export type ProductStatus = "active" | "inactive";
export type ProductViewMode = "grid" | "list";

export interface ProductActionHandlers {
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
  onDuplicate: (product: Product) => void;
}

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
