import { Archive, CircleCheck, Trash2 } from "lucide-react";

import BulkActionToolbar from "@/components/ui/BulkActionToolbar";
import Button from "@/components/ui/Button";

interface ProductBulkActionsProps {
  selectedCount: number;
  onActivate: () => void;
  onDeactivate: () => void;
  onDelete: () => void;
  onClear: () => void;
}

export default function ProductBulkActions({
  selectedCount,
  onActivate,
  onDeactivate,
  onDelete,
  onClear,
}: ProductBulkActionsProps) {
  return (
    <BulkActionToolbar selectedCount={selectedCount} onClear={onClear}>
      <Button variant="outline" onClick={onActivate}>
        <CircleCheck aria-hidden="true" className="size-4" />
        Activate
      </Button>
      <Button variant="outline" onClick={onDeactivate}>
        <Archive aria-hidden="true" className="size-4" />
        Deactivate
      </Button>
      <Button variant="danger" onClick={onDelete}>
        <Trash2 aria-hidden="true" className="size-4" />
        Delete
      </Button>
    </BulkActionToolbar>
  );
}
