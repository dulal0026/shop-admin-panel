import PageHeader from
  "@/components/admin/shared/PageHeader";

import {
  Card,
  CardContent,
} from "@/components/ui/Card";

export default function CreateProductPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Product"
        description="Add a new product to your catalog."
      />

      <Card>
        <CardContent className="p-6">
          Product creation form will be
          implemented in Lesson 14.5.
        </CardContent>
      </Card>
    </div>
  );
}