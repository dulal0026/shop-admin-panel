import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

export type ToastVariant = "success" | "error" | "warning" | "info";

const variants = {
  success: { Icon: CircleCheck, color: "text-success" },
  error: { Icon: CircleAlert, color: "text-danger" },
  warning: { Icon: TriangleAlert, color: "text-warning-foreground bg-warning" },
  info: { Icon: Info, color: "text-info" },
};

interface ToastProps {
  message: string;
  variant: ToastVariant;
  onDismiss: () => void;
}

export default function Toast({ message, variant, onDismiss }: ToastProps) {
  const { Icon, color } = variants[variant];

  return (
    <div className="pointer-events-auto flex items-start gap-3 rounded-card border border-border bg-card p-3 text-card-foreground shadow-dropdown">
      <Icon aria-hidden="true" className={`mt-1.5 size-5 shrink-0 rounded-full ${color}`} />
      <p role={variant === "error" ? "alert" : undefined} className="min-w-0 flex-1 break-words py-1.5 text-sm">
        {message}
      </p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-button text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
