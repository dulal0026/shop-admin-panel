"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { adminNavigation } from "@/config/admin-navigation";
import { isActiveRoute } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface AdminNavigationProps {
  isCollapsed?: boolean;
  onNavigate?: () => void;
}

export default function AdminNavigation(props: AdminNavigationProps) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="flex-1" />}>
      <NavigationLinks {...props} />
    </Suspense>
  );
}

function NavigationLinks({
  isCollapsed = false,
  onNavigate,
}: AdminNavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin navigation"
      className="min-h-0 flex-1 overflow-y-auto p-3"
    >
      {!isCollapsed && (
        <p
          className="
            mb-3 px-3 text-xs font-medium
            uppercase tracking-wider
            text-muted-foreground
          "
        >
          Management
        </p>
      )}

      <ul className="space-y-1">
        {adminNavigation.map((item) => {
          const Icon = item.icon;

          const isActive = isActiveRoute(
            pathname,
            item.href
          );

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onNavigate={onNavigate}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : undefined
                }
                aria-label={
                  isCollapsed
                    ? item.label
                    : undefined
                }
                title={
                  isCollapsed
                    ? item.label
                    : undefined
                }
                className={cn(
                  "relative flex h-11 items-center gap-3",
                  "rounded-button px-3",
                  "text-sm font-medium",
                  "transition-colors",
                  "focus-visible:outline-2",
                  "focus-visible:outline-ring",

                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",

                  isCollapsed &&
                    "justify-center px-0"
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="
                      absolute inset-y-2 left-0
                      w-0.5 rounded-full
                      bg-primary
                    "
                  />
                )}

                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />

                {!isCollapsed && (
                  <span className="truncate">
                    {item.label}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
