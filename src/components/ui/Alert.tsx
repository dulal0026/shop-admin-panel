import {
  cva,
  type VariantProps,
} from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  [
    "flex items-start gap-3",
    "rounded-card border p-4",
    "motion-safe:animate-fade-in",
  ],
  {
    variants: {
      variant: {
        success:
          "border-success/30 bg-success/10 text-success",

        error:
          "border-danger/30 bg-danger/10 text-danger",

        warning:
          "border-warning/40 bg-warning/10 text-foreground",

        info:
          "border-info/30 bg-info/10 text-info",
      },
    },

    defaultVariants: {
      variant: "info",
    },
  }
);

interface AlertProps
  extends VariantProps<typeof alertVariants> {
  title: string;
  description: string;
  className?: string;
  onClose?: () => void;
}

const icons = {
  success: "✓",
  error: "✕",
  warning: "⚠",
  info: "ⓘ",
};

export default function Alert({
  variant = "info",
  title,
  description,
  className,
  onClose,
}: AlertProps) {
  const currentVariant = variant ?? "info";

  return (
    <div
      role={
        currentVariant === "error"
          ? "alert"
          : "status"
      }
      className={cn(
        alertVariants({
          variant: currentVariant,
        }),
        className
      )}
    >
      <span
        aria-hidden="true"
        className="shrink-0 text-xl font-bold"
      >
        {icons[currentVariant]}
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-foreground">
          {title}
        </h3>

        <p className="mt-1 text-sm text-foreground">
          {description}
        </p>
      </div>

      {onClose && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onClose}
          className="
            grid size-8 shrink-0 place-items-center
            rounded-button text-foreground
            hover:bg-muted
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          ✕
        </button>
      )}
    </div>
  );
}