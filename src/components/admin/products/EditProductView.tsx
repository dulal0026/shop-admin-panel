
"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  PackageX,
} from "lucide-react";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import ProductForm from "./ProductForm";
import { ProductCatalogLoading, ProductStorageWarning } from "./ProductCatalogFeedback";

import { Card, CardContent } from
  "@/components/ui/Card";

import { useProducts } from
  "@/context/ProductContext";

import { toProductFormValues } from
  "@/lib/product-validation";

import type {
  ProductFormData,
} from "@/types/product";

interface EditProductViewProps {
  productId: string;
}

const backLinkClassName = `
  inline-flex h-control items-center
  justify-center gap-2 rounded-button
  border border-input px-4
  text-sm font-medium text-foreground
  transition-colors hover:bg-muted
  focus-visible:outline-2
  focus-visible:outline-ring
`;

export default function EditProductView({
  productId,
}: EditProductViewProps) {
  const router = useRouter();

  const {
    products,
    isReady,
    storageError,
    updateProduct,
  } = useProducts();

  const id = Number(productId);

  const isValidId =
    /^\d+$/.test(productId) &&
    Number.isSafeInteger(id) &&
    id > 0;

  const product = isValidId
    ? products.find((item) => item.id === id)
    : undefined;

  function handleCancel() {
    router.push("/admin/products");
  }

  if (!isReady) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <PageHeader title="Edit Product" description="Manage product information." />
        <ProductCatalogLoading />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <PageHeader
          title="Edit Product"
          description="Manage product information."
        />

        <ProductStorageWarning error={storageError} />

        <Card>
          <CardContent
            className="
              flex flex-col items-center
              gap-4 p-10 text-center
            "
          >
            <div
              className="
                grid size-16 place-items-center
                rounded-full bg-muted
              "
            >
              <PackageX
                aria-hidden="true"
                className="
                  size-8 text-muted-foreground
                "
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold">
                Product not found
              </h2>

              <p className="text-sm text-muted-foreground">
                This product does not exist or
                may have been deleted.
              </p>
            </div>

            <Link
              href="/admin/products"
              className={backLinkClassName}
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4"
              />

              Back to Products
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const existingSkus = products
    .filter((item) => item.id !== product.id)
    .map((item) => item.sku);

  function handleSubmit(data: ProductFormData) {
    updateProduct(id, data);

    router.push("/admin/products");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <ProductForm
        key={product.id}
        renderHeader={(confirmNavigation) => (
          <>
            <PageHeader
              title="Edit Product"
              description={`Update product #${product.id} · ${product.sku}`}
              actions={
                <Link
                  href="/admin/products"
                  className={backLinkClassName}
                  onNavigate={(event) => {
                    if (!confirmNavigation()) event.preventDefault();
                  }}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Back to Products
                </Link>
              }
            />
            <ProductStorageWarning error={storageError} />
          </>
        )}
        initialValues={toProductFormValues(product)}
        existingSkus={existingSkus}
        submitLabel="Update Product"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}
