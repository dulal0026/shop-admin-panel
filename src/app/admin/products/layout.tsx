import type { ReactNode } from "react";

import { ProductProvider } from
  "@/context/ProductContext";

import { products } from "@/data/products";

interface ProductsLayoutProps {
  children: ReactNode;
}

export default function ProductsLayout({
  children,
}: ProductsLayoutProps) {
  return (
    <ProductProvider initialProducts={products}>
      {children}
    </ProductProvider>
  );
}