import type { Metadata } from "next";

import ProductsView from
  "@/components/admin/products/ProductsView";

import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return <ProductsView products={products} />;
}