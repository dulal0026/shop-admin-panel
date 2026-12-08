import Link from "next/link";

import {
  adminNavigation,
} from "@/config/admin-navigation";

export default function AdminSidebar() {
  return (
    <aside
      className="
        sticky top-0
        hidden h-dvh w-sidebar shrink-0
        flex-col
        border-r border-border
        bg-card text-card-foreground
        lg:flex
      "
    >
      {/* Brand */}

      <div
        className="
          flex h-header shrink-0
          items-center
          border-b border-border
          px-6
        "
      >
        <Link
          href="/admin"
          className="text-xl font-bold text-primary"
        >
          🌿 Tree Shop
        </Link>
      </div>

      {/* Navigation */}

      <nav
        aria-label="Admin navigation"
        className="min-h-0 flex-1 overflow-y-auto p-4"
      >
        <p
          className="
            mb-3 px-3 text-xs
            font-medium uppercase
            tracking-wider
            text-muted-foreground
          "
        >
          Management
        </p>

        <div className="space-y-1">
          {adminNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                flex items-center gap-3
                rounded-button px-3 py-3
                text-sm font-medium
                text-muted-foreground
                transition-colors
                hover:bg-muted
                hover:text-foreground
                focus-visible:outline-2
                focus-visible:outline-ring
              "
            >
              <span
                aria-hidden="true"
                className="w-5 shrink-0 text-center"
              >
                {item.icon}
              </span>

              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Administrator profile */}

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          <div
            className="
              grid size-10 shrink-0
              place-items-center
              rounded-full bg-primary
              text-sm font-semibold
              text-primary-foreground
            "
          >
            AD
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              Administrator
            </p>

            <p className="truncate text-xs text-muted-foreground">
              Admin Workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}