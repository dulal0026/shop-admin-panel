export type ProductStatus = "active" | "inactive";
export type ProductViewMode = "grid" | "list";

export interface ProductActionHandlers {
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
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