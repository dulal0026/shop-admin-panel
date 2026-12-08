import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-card border border-border",
        "bg-card text-card-foreground shadow-card",
        className
      )}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex flex-col gap-1.5 p-6",
        className
      )}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={cn(
        "text-xl font-semibold tracking-heading",
        className
      )}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      {...props}
      className={cn(
        "text-sm text-muted-foreground",
        className
      )}
    />
  );
}

export function CardContent({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "p-6 pt-0",
        className
      )}
    />
  );
}

export function CardFooter({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex items-center gap-3",
        "border-t border-border p-6",
        className
      )}
    />
  );
}