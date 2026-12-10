import type { Product } from "@/types/product";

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

    if (product.stock === 0) statistics.outOfStockProducts++;
    else if (product.stock <= product.reorderLevel) statistics.lowStockProducts++;

    statistics.totalAvailableStock += product.stock;
    statistics.potentialRetailValue += product.stock * product.price;
  }

  return statistics;
}
