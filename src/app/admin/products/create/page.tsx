import type { Metadata } from "next";

import CreateProductView from
  "@/components/admin/products/CreateProductView";

export const metadata: Metadata = {
  title: "Add Product",
};

export default function CreateProductPage() {
  return <CreateProductView />;
}