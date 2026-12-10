import type { Metadata } from "next";
import { Suspense } from "react";

import EditProductView from
  "@/components/admin/products/EditProductView";
import { ProductCatalogLoading } from "@/components/admin/products/ProductCatalogFeedback";

export const metadata: Metadata = {
  title: "Edit Product",
};

interface EditProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditProductPage({ params }: EditProductPageProps) {
  return (
    <Suspense fallback={<ProductCatalogLoading />}>
      <EditProductRoute params={params} />
    </Suspense>
  );
}

async function EditProductRoute({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  return <EditProductView productId={id} />;
}
