
"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { Save } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";
import { useUnsavedChanges } from "@/hooks/useUnsavedChanges";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import ProductImageUpload from "./ProductImageUpload";

import {
  initialProductFormValues,
  normalizeSku,
  validateProduct,
  toProductFormData,
} from "@/lib/product-validation";

import type {
  ProductFormValues,
  ProductFormErrors,
  ProductFormData,
} from "@/types/product";

interface ProductFormProps {
  initialValues?: ProductFormValues;
  submitLabel?: string;
  existingSkus?: string[];
  renderHeader?: (confirmNavigation: () => boolean) => ReactNode;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
}

const categories = [
  "Fruit Trees",
  "Flowering Plants",
  "Indoor Plants",
  "Medicinal Plants",
  "Other",
];

export default function ProductForm({
  initialValues,
  submitLabel = "Save Product",
  existingSkus = [],
  renderHeader,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [baseline] = useState(initialValues ?? initialProductFormValues);
  const [values, setValues] =
    useState<ProductFormValues>(baseline);

  const [errors, setErrors] =
    useState<ProductFormErrors>({});

  const isDirty = (Object.keys(baseline) as (keyof ProductFormValues)[])
    .some((key) => baseline[key] !== values[key]);
  const { confirmNavigation, markSubmitted } = useUnsavedChanges(isDirty);
  const { showToast } = useToast();

  function updateField<
    K extends keyof ProductFormValues
  >(
    field: K,
    value: ProductFormValues[K]
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    if (initialValues && !isDirty) return;

    const validationErrors =
      validateProduct(values);

    const normalizedSku = normalizeSku(values.sku);

    if (
      normalizedSku &&
      existingSkus.some(
        (sku) => normalizeSku(sku) === normalizedSku
      )
    ) {
      validationErrors.sku =
        "This SKU already exists.";
      showToast("Choose a unique SKU for this product.", "error");
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      onSubmit(toProductFormData(values));
      markSubmitted();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to save product.", "error");
    }
  }

  const categoryOptions = Array.from(
    new Set([
      ...categories,
      ...(values.category ? [values.category] : []),
    ])
  ).map((category) => ({
    label: category,
    value: category,
  }));

  const form = (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* General Information */}

      <Card>
        <CardHeader>
          <CardTitle>
            General Information
          </CardTitle>

          <CardDescription>
            Basic product details and identification.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <Input
            label="Product Name *"
            placeholder="e.g. Orange Tree"
            value={values.name}
            error={errors.name}
            required
            onChange={(event) =>
              updateField("name", event.target.value)
            }
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="SKU *"
              placeholder="e.g. TR-009"
              value={values.sku}
              error={errors.sku}
              required
              onChange={(event) =>
                updateField("sku", event.target.value)
              }
            />

            <Select
              label="Category *"
              placeholder="Select category"
              options={categoryOptions}
              value={values.category}
              error={errors.category}
              required
              onChange={(event) =>
                updateField("category", event.target.value)
              }
            />
          </div>

          <Textarea
            label="Description"
            placeholder="Describe your product..."
            value={values.description}
            maxLength={500}
            rows={5}
            helperText={`${values.description.length}/500 characters`}
            onChange={(event) =>
              updateField(
                "description",
                event.target.value
              )
            }
          />
        </CardContent>
      </Card>

      {/* Pricing and Inventory */}

      <Card>
        <CardHeader>
          <CardTitle>
            Pricing and Inventory
          </CardTitle>

          <CardDescription>
            Configure selling price and inventory levels.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div
            className="
              grid grid-cols-1 gap-5
              sm:grid-cols-2
            "
          >
            <Input
              label="Selling Price (৳) *"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={values.price}
              error={errors.price}
              required
              onChange={(event) =>
                updateField("price", event.target.value)
              }
            />

            <Input
              label="Initial Stock *"
              type="number"
              min="0"
              step="1"
              value={values.stock}
              error={errors.stock}
              required
              onChange={(event) =>
                updateField("stock", event.target.value)
              }
            />

            <Input
              label="Reorder Level *"
              type="number"
              min="0"
              step="1"
              value={values.reorderLevel}
              error={errors.reorderLevel}
              helperText="Low stock threshold."
              required
              onChange={(event) =>
                updateField(
                  "reorderLevel",
                  event.target.value
                )
              }
            />

            <Select
              label="Product Status"
              value={values.status}
              options={[
                {
                  label: "Active",
                  value: "active",
                },
                {
                  label: "Inactive",
                  value: "inactive",
                },
              ]}
              onChange={(event) =>
                updateField(
                  "status",
                  event.target.value as ProductFormValues["status"]
                )
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Product Image */}

      <Card>
        <CardHeader>
          <CardTitle>
            Product Image
          </CardTitle>

          <CardDescription>
            Select an optional image for your product.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ProductImageUpload
            value={values.imageUrl}
            onChange={(value) =>
              updateField("imageUrl", value)
            }
          />
        </CardContent>
      </Card>

      {/* Form Actions */}

      <div
        className="
          flex flex-col-reverse gap-3
          border-t border-border pt-5
          sm:flex-row sm:justify-end
        "
      >
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (confirmNavigation()) onCancel();
          }}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={Boolean(initialValues) && !isDirty}>
          <Save
            aria-hidden="true"
            className="size-4"
          />

          {submitLabel}
        </Button>
      </div>
    </form>
  );

  return (
    <>
      {renderHeader?.(confirmNavigation)}
      {form}
    </>
  );
}
