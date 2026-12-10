import {
  useId,
  type ComponentProps,
} from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps
  extends ComponentProps<"select"> {
  label?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
}

export default function Select({
  label,
  error,
  placeholder,
  options,
  id,
  className,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          {...props}
          id={selectId}
          aria-invalid={!!error}
          aria-describedby={
            error ? errorId : undefined
          }
          className={cn(
            "h-control w-full appearance-none",
            "cursor-pointer rounded-input border",
            "bg-background pl-3 pr-10",
            "text-sm text-foreground",
            "transition-colors",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-1",
            "disabled:cursor-not-allowed",
            "disabled:opacity-60",
            error
              ? "border-danger focus-visible:outline-danger"
              : "border-input focus-visible:outline-ring",
            className
          )}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          aria-hidden="true"
          className="
            pointer-events-none absolute
            right-3 top-1/2 size-4
            -translate-y-1/2
            text-muted-foreground
          "
        />
      </div>

      {error && (
        <p id={errorId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}