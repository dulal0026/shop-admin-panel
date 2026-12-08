import type { ComponentProps } from "react";
import {
  cva,
  type VariantProps,
} from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-button font-medium",
    "cursor-pointer transition duration-200",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",
    "focus-visible:outline-ring",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "motion-safe:active:scale-95",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary-hover",

        secondary:
          "bg-secondary text-secondary-foreground hover:opacity-85",

        danger:
          "bg-danger text-danger-foreground hover:opacity-85",

        outline:
          "border border-input bg-transparent text-foreground hover:bg-muted",

        ghost:
          "bg-transparent text-foreground hover:bg-muted",
      },

      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-control px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
      },

      fullWidth: {
        true: "w-full",
        false: "",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  }
);

interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export default function Button({
  children,
  className,
  variant,
  size,
  fullWidth,
  isLoading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        buttonVariants({
          variant,
          size,
          fullWidth,
        }),
        className
      )}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="
            size-4 shrink-0 animate-spin
            rounded-full border-2
            border-current border-t-transparent
            motion-reduce:animate-none
          "
        />
      )}

      {children}
    </button>
  );
}