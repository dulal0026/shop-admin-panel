import type { Metadata } from "next";
import { Suspense } from "react";

import ProductCatalogSkeleton from "@/components/admin/products/ProductCatalogSkeleton";
import ProductsView from
  "@/components/admin/products/ProductsView";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductCatalogSkeleton />}>
      <ProductsView />
    </Suspense>
  );
}
