import {
  useId,
  type ComponentProps,
} from "react";

import { cn } from "@/lib/utils";

interface TextareaProps
  extends ComponentProps<"textarea"> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Textarea({
  label,
  error,
  helperText,
  id,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}

      <textarea
        rows={4}
        {...props}
        id={textareaId}
        aria-invalid={!!error}
        aria-describedby={
          error || helperText
            ? messageId
            : undefined
        }
        className={cn(
          "min-h-28 w-full resize-y",
          "rounded-input border bg-background",
          "px-3 py-2.5 text-sm text-foreground",
          "placeholder:text-muted-foreground",
          "transition-colors",
          "focus-visible:outline-2",
          "focus-visible:outline-offset-1",
          error
            ? "border-danger focus-visible:outline-danger"
            : "border-input focus-visible:outline-ring",
          className
        )}
      />

      {(error || helperText) && (
        <p
          id={messageId}
          className={cn(
            "text-xs",
            error
              ? "text-danger"
              : "text-muted-foreground"
          )}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}