import type { Product, ProductStockFilter } from "@/types/product";

export function getProductStockStatus(
  stock: number,
  reorderLevel: number,
): Exclude<ProductStockFilter, "all"> {
  if (stock === 0) return "out-of-stock";
  return stock <= reorderLevel ? "low-stock" : "in-stock";
}

export function getProductStatistics(products: readonly Product[]) {
  const statistics = {
    totalProducts: products.length,
    activeProducts: 0,
    inactiveProducts: 0,
    lowStockProducts: 0,
    outOfStockProducts: 0,
    totalAvailableStock: 0,
    potentialRetailValue: 0,
  };

  for (const product of products) {
    if (product.status === "active") statistics.activeProducts++;
    else statistics.inactiveProducts++;

    const stockStatus = getProductStockStatus(product.stock, product.reorderLevel);
    if (stockStatus === "out-of-stock") statistics.outOfStockProducts++;
    else if (stockStatus === "low-stock") statistics.lowStockProducts++;

    statistics.totalAvailableStock += product.stock;
    statistics.potentialRetailValue += product.stock * product.price;
  }

  return statistics;
}
