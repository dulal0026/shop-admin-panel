"use client";

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
  className?: string;
  decorative?: boolean;
}

const avatarSizes: Record<AvatarSize, { pixels: number; classes: string }> = {
  sm: { pixels: 32, classes: "size-8 text-xs" },
  md: { pixels: 40, classes: "size-10 text-sm" },
  lg: { pixels: 48, classes: "size-12 text-base" },
  xl: { pixels: 64, classes: "size-16 text-xl" },
};

function getInitials(name: string) {
  return name.trim().normalize("NFC").split(/\s+/, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase() || "?";
}

function AvatarImage({ src, initials, pixels }: { src: string; initials: string; pixels: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span aria-hidden="true">{initials}</span>;

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={`${pixels}px`}
      unoptimized={!src.startsWith("/") || src.startsWith("//")}
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function Avatar({ name, src, size = "md", className, decorative = false }: AvatarProps) {
  const { classes, pixels } = avatarSizes[size];
  const initials = getInitials(name);
  const imageSrc = src?.trim();

  return (
    <span
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : name.trim() || "Unnamed user"}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 font-semibold text-primary",
        classes,
        className,
      )}
    >
      {imageSrc
        ? <AvatarImage key={imageSrc} src={imageSrc} initials={initials} pixels={pixels} />
        : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}
