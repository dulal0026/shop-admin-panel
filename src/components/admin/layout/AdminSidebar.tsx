import Link from "next/link";
import { Sprout } from "lucide-react";

import AdminNavigation from "./AdminNavigation";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  isCollapsed: boolean;
}

export default function AdminSidebar({
  isCollapsed,
}: AdminSidebarProps) {
  return (
    <aside
      id="desktop-admin-sidebar"
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0",
        "flex-col border-r border-border",
        "bg-card text-card-foreground",
        "transition-[width] duration-300 ease-in-out",
        "motion-reduce:transition-none",
        "lg:flex",
        isCollapsed
          ? "w-sidebar-collapsed"
          : "w-sidebar"
      )}
    >
      {/* Brand */}

      <div
        className={cn(
          "flex h-header shrink-0 items-center",
          "border-b border-border",
          isCollapsed
            ? "justify-center px-0"
            : "px-5"
        )}
      >
        <Link
          href="/admin"
          aria-label="Tree Shop Dashboard"
          className="flex min-w-0 items-center gap-3"
        >
          <div
            className="
              grid size-10 shrink-0
              place-items-center rounded-lg
              bg-primary text-primary-foreground
            "
          >
            <Sprout
              aria-hidden="true"
              className="size-6"
            />
          </div>

          {!isCollapsed && (
            <span className="truncate text-xl font-bold text-primary">
              Tree Shop
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}

      <AdminNavigation
        isCollapsed={isCollapsed}
      />

      {/* Administrator */}

      <div className="shrink-0 border-t border-border p-3">
        <div
          className={cn(
            "flex items-center gap-3",
            isCollapsed && "justify-center"
          )}
        >
          <div
            className="
              grid size-10 shrink-0
              place-items-center rounded-full
              bg-primary text-primary-foreground
              text-sm font-semibold
            "
          >
            AD
          </div>

          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                Administrator
              </p>

              <p className="truncate text-xs text-muted-foreground">
                Admin Workspace
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}