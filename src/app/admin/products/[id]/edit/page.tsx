import PageHeader from
  "@/components/admin/shared/PageHeader";

import {
  Card,
  CardContent,
} from "@/components/ui/Card";

interface EditProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Product"
        description={`Update product #${id}.`}
      />

      <Card>
        <CardContent className="space-y-2 p-6">
          <p className="text-sm text-muted-foreground">
            Product ID
          </p>

          <p className="text-2xl font-bold text-primary">
            {id}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}