import { SearchX } from "lucide-react";

import Button from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default function ProductSearchEmpty({ onReset }: { onReset: () => void }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
        <SearchX aria-hidden="true" className="size-10 text-muted-foreground" />
        <h3 className="text-lg font-semibold text-foreground">No matching products</h3>
        <p className="text-sm text-muted-foreground">Try a different search term or clear your filters.</p>
        <Button variant="outline" onClick={onReset}>Clear Filters</Button>
      </CardContent>
    </Card>
  );
}
