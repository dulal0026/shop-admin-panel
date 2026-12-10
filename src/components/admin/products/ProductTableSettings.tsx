import Button from "@/components/ui/Button";
import type { TableDensity } from "@/types/product";

interface ProductTableSettingsProps {
  density: TableDensity;
  striped: boolean;
  onDensityChange: (density: TableDensity) => void;
  onStripedChange: (striped: boolean) => void;
}

const densityOptions = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
] as const;

export default function ProductTableSettings({
  density,
  striped,
  onDensityChange,
  onStripedChange,
}: ProductTableSettingsProps) {
  return (
    <div role="group" aria-label="Table appearance" className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div role="group" aria-label="Table density" className="inline-flex gap-1 rounded-button border border-border bg-muted p-1">
        {densityOptions.map(({ value, label }) => (
          <Button
            key={value}
            size="sm"
            variant="ghost"
            aria-pressed={density === value}
            onClick={() => onDensityChange(value)}
            className={density === value ? "bg-card text-primary shadow-card hover:bg-card" : "text-muted-foreground"}
          >
            {label}
          </Button>
        ))}
      </div>

      <label className="inline-flex min-h-control cursor-pointer items-center gap-2 text-sm text-foreground">
        <input
          type="checkbox"
          checked={striped}
          onChange={(event) => onStripedChange(event.target.checked)}
          className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        Striped rows
      </label>
    </div>
  );
}
