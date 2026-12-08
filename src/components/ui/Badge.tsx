import type { ComponentProps } from "react";

import {
  cva,
  type VariantProps,
} from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full font-medium",
  {
    variants: {
      variant: {
        success:
          "bg-success text-success-foreground",

        danger:
          "bg-danger text-danger-foreground",

        warning:
          "bg-warning text-warning-foreground",

        info:
          "bg-info text-info-foreground",

        neutral:
          "bg-muted text-muted-foreground",
      },

      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },

    defaultVariants: {
      variant: "neutral",
      size: "sm",
    },
  }
);

interface BadgeProps
  extends ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export default function Badge({
  children,
  variant,
  size,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        badgeVariants({ variant, size }),
        className
      )}
    >
      {children}
    </span>
  );
}