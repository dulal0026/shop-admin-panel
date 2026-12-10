"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronRight,
  House,
} from "lucide-react";

import {
  generateBreadcrumbs,
} from "@/lib/navigation";

export default function AdminBreadcrumbs() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="h-5" />}>
      <BreadcrumbLinks />
    </Suspense>
  );
}

function BreadcrumbLinks() {
  const pathname = usePathname();

  const breadcrumbs =
    generateBreadcrumbs(pathname);

  return (
    <nav
      aria-label="Breadcrumb"
      className="min-w-0"
    >
      <ol
        className="
          flex flex-wrap items-center gap-2
          text-sm
        "
      >
        {breadcrumbs.map((item, index) => (
          <li
            key={item.href}
            className="flex min-w-0 items-center gap-2"
          >
            {index > 0 && (
              <ChevronRight
                aria-hidden="true"
                className="
                  size-4 shrink-0
                  text-muted-foreground
                "
              />
            )}

            {item.isCurrent ? (
              <span
                aria-current="page"
                className="font-medium text-foreground"
              >
                {item.label}
              </span>
            ) : item.isLink ? (
              <Link
                href={item.href}
                className="
                  flex items-center gap-2
                  text-muted-foreground
                  transition-colors
                  hover:text-primary
                  focus-visible:outline-2
                  focus-visible:outline-ring
                "
              >
                {index === 0 && (
                  <House
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                )}

                {item.label}
              </Link>
            ) : (
              <span className="text-muted-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
