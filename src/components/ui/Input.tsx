import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Input({
  label,
  error,
  helperText,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();

  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const describedBy = [
    props["aria-describedby"],
    helperText ? helperId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={
          error ? true : props["aria-invalid"]
        }
        aria-describedby={describedBy || undefined}
        className={cn(
          [
            "h-control w-full rounded-input border",
            "bg-background px-3",
            "text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "transition-colors",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-1",
            "disabled:cursor-not-allowed",
            "disabled:bg-muted",
            "disabled:opacity-60",
          ],

          error
            ? "border-danger focus-visible:outline-danger"
            : "border-input focus-visible:outline-ring",

          className
        )}
      />

      {helperText && (
        <p
          id={helperId}
          className="text-xs text-muted-foreground"
        >
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}