import PageHeader from "./PageHeader";

import {
  Card,
  CardContent,
} from "@/components/ui/Card";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  icon?: string;
}

export default function ModulePlaceholder({
  title,
  description,
  icon = "📋",
}: ModulePlaceholderProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
      />

      <Card>
        <CardContent className="p-12 text-center">
          <p
            aria-hidden="true"
            className="text-4xl"
          >
            {icon}
          </p>

          <h2 className="mt-4 text-lg font-semibold">
            {title} Management
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            This module will be implemented in an
            upcoming lesson.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}