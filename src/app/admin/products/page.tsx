import type { Metadata } from "next";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
      />

      <Card>
        <CardHeader>
          <CardTitle>
            Product Management
          </CardTitle>

          <CardDescription>
            View and manage all products.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div
            className="
              rounded-card border
              border-dashed border-border
              p-10 text-center
            "
          >
            <p className="text-4xl" aria-hidden="true">
              📦
            </p>

            <p className="mt-4 font-medium">
              Product List
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Product management will be implemented
              in Lesson 14.5.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}