"use client";

import { useState } from "react";
import Image from "next/image";

import { Sprout } from "lucide-react";

import { cn } from "@/lib/utils";

interface ProductImageProps {
  src?: string;
  alt: string;
  variant?: "thumbnail" | "card";
  className?: string;
}

export default function ProductImage({
  src,
  alt,
  variant = "card",
  className,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] =
    useState<string | null>(null);

  const isThumbnail = variant === "thumbnail";

  const showFallback = !src || failedSrc === src;

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden",
        "bg-muted",

        isThumbnail
          ? "size-12 rounded-lg"
          : "aspect-[4/3] w-full",

        className
      )}
    >
      {showFallback ? (
        <div
          role="img"
          aria-label={`${alt} — image unavailable`}
          className="
            absolute inset-0
            grid place-items-center
            text-muted-foreground
          "
        >
          <Sprout
            aria-hidden="true"
            className={
              isThumbnail ? "size-6" : "size-12"
            }
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={
            isThumbnail
              ? "48px"
              : "(max-width: 639px) 100vw, (max-width: 1279px) 50vw, (max-width: 1535px) 33vw, 25vw"
          }
          className="object-cover"
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  );
}