"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ProductForm from "./ProductForm";
import { ProductCatalogLoading, ProductStorageWarning } from "./ProductCatalogFeedback";

import { useProducts } from
  "@/context/ProductContext";

import type {
  ProductFormData,
} from "@/types/product";

export default function CreateProductView() {
  const router = useRouter();

  const { products, isReady, storageError, addProduct } = useProducts();

  function handleSubmit(data: ProductFormData) {
    addProduct(data);

    router.push("/admin/products");
  }

  function handleCancel() {
    router.push("/admin/products");
  }

  function renderHeader(confirmNavigation?: () => boolean) {
    return (
      <PageHeader
        title="Add Product"
        description="Create a new product in your catalog."
        actions={
          <Link
            href="/admin/products"
            onNavigate={(event) => {
              if (confirmNavigation && !confirmNavigation()) event.preventDefault();
            }}
            className="
              inline-flex h-control
              items-center justify-center gap-2
              rounded-button border border-input
              px-4 text-sm font-medium
              text-foreground transition-colors
              hover:bg-muted
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4"
            />

            Back to Products
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {!isReady ? (
        <>
          {renderHeader()}
          <ProductCatalogLoading />
        </>
      ) : (
        <ProductForm
          renderHeader={(confirmNavigation) => (
            <>
              {renderHeader(confirmNavigation)}
              <ProductStorageWarning error={storageError} />
            </>
          )}
          existingSkus={products.map((product) => product.sku)}
          submitLabel="Save Product"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
