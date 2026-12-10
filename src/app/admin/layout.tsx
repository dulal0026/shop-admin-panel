import type { Metadata } from "next";
import type { ReactNode } from "react";

import AdminShell from
  "@/components/admin/layout/AdminShell";

import { ProductProvider } from "@/context/ProductContext";
import { ToastProvider } from "@/context/ToastContext";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard | Tree Shop",
    template: "%s | Tree Shop Admin",
  },
  description: "Tree Shop administration workspace",
};

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  return (
    <ToastProvider>
      <ProductProvider initialProducts={products}>
        <AdminShell>{children}</AdminShell>
      </ProductProvider>
    </ToastProvider>
  );
}
