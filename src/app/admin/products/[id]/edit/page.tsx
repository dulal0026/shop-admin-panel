import type { Metadata } from "next";

import EditProductView from
  "@/components/admin/products/EditProductView";

export const metadata: Metadata = {
  title: "Edit Product",
};

interface EditProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  return <EditProductView productId={id} />;
}