
import type {
  ProductFormValues,
  ProductFormErrors,
  ProductFormData,
} from "@/types/product";

export function normalizeSku(sku: string) {
  return sku.trim().toUpperCase();
}

export const initialProductFormValues: ProductFormValues = {
  name: "",
  sku: "",
  category: "",
  description: "",
  price: "",
  stock: "0",
  reorderLevel: "10",
  status: "active",
  imageUrl: "",
};

export function validateProduct(
  values: ProductFormValues
): ProductFormErrors {
  const errors: ProductFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Product name is required.";
  }

  if (!values.sku.trim()) {
    errors.sku = "SKU is required.";
  }

  if (!values.category.trim()) {
    errors.category = "Select a category.";
  }

  const price = Number(values.price);

  if (
    !values.price.trim() ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    errors.price = "Enter a valid price greater than zero.";
  }

  const stock = Number(values.stock);

  if (
    !values.stock.trim() ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    errors.stock = "Enter a non-negative whole number.";
  }

  const reorderLevel = Number(values.reorderLevel);

  if (
    !values.reorderLevel.trim() ||
    !Number.isInteger(reorderLevel) ||
    reorderLevel < 0
  ) {
    errors.reorderLevel =
      "Enter a non-negative whole number.";
  }

  return errors;
}

export function toProductFormData(
  values: ProductFormValues
): ProductFormData {
  return {
    name: values.name.trim(),
    sku: normalizeSku(values.sku),
    category: values.category,
    description: values.description.trim(),
    price: Number(values.price),
    stock: Number(values.stock),
    reorderLevel: Number(values.reorderLevel),
    status: values.status,
    imageUrl: values.imageUrl || undefined,
  };
}

export function toProductFormValues(
  product: ProductFormData
): ProductFormValues {
  return {
    name: product.name,
    sku: product.sku,
    category: product.category,
    description: product.description ?? "",
    price: String(product.price),
    stock: String(product.stock),
    reorderLevel: String(product.reorderLevel),
    status: product.status,
    imageUrl: product.imageUrl ?? "",
  };
}
