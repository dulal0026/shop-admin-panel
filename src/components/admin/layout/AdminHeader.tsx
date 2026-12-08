import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
} from "lucide-react";

import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

import AdminBreadcrumbs from
  "./AdminBreadcrumbs";

import AdminProfileDropdown from
  "./AdminProfileDropdown";

interface AdminHeaderProps {
  isSidebarCollapsed: boolean;
  isMobileMenuOpen: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

export default function AdminHeader({
  isSidebarCollapsed,
  isMobileMenuOpen,
  onToggleSidebar,
  onOpenMobileMenu,
}: AdminHeaderProps) {
  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-border
        bg-card text-card-foreground
      "
    >
      <div
        className="
          flex min-h-header
          items-center justify-between
          gap-3 px-4 py-3 sm:px-6
        "
      >
        {/* Left section */}

        <div className="flex min-w-0 flex-1 items-center gap-3">
          {/* Desktop sidebar toggle */}

          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={
              isSidebarCollapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            aria-expanded={!isSidebarCollapsed}
            aria-controls="desktop-admin-sidebar"
            className="
              hidden size-10 shrink-0
              cursor-pointer place-items-center
              rounded-button
              text-muted-foreground
              hover:bg-muted hover:text-foreground
              focus-visible:outline-2
              focus-visible:outline-ring
              lg:grid
            "
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen
                aria-hidden="true"
                className="size-5"
              />
            ) : (
              <PanelLeftClose
                aria-hidden="true"
                className="size-5"
              />
            )}
          </button>

          {/* Mobile menu toggle */}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-admin-sidebar"
            aria-haspopup="dialog"
            className="
              grid size-10 shrink-0
              cursor-pointer place-items-center
              rounded-button
              text-muted-foreground
              hover:bg-muted hover:text-foreground
              focus-visible:outline-2
              focus-visible:outline-ring
              lg:hidden
            "
          >
            <Menu
              aria-hidden="true"
              className="size-6"
            />
          </button>

          <div
            aria-hidden="true"
            className="
              hidden h-6 w-px shrink-0
              bg-border sm:block
            "
          />

          {/* Desktop breadcrumbs */}

          <div className="hidden min-w-0 md:block">
            <AdminBreadcrumbs />
          </div>

          {/* Mobile workspace title */}

          <p className="truncate font-semibold md:hidden">
            Tree Shop
          </p>
        </div>

        {/* Right section */}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden xl:block">
            <ThemeSwitcher />
          </div>

          <div
            role="img"
            aria-label="Notifications"
            className="
              relative grid size-9
              place-items-center
              text-muted-foreground
            "
          >
            <Bell
              aria-hidden="true"
              className="size-5"
            />

            <span
              aria-hidden="true"
              className="
                absolute right-1.5 top-1.5
                size-2 rounded-full
                bg-danger
              "
            />
          </div>

          <div
            aria-hidden="true"
            className="h-6 w-px bg-border"
          />

          <AdminProfileDropdown />
        </div>
      </div>

      {/* Mobile breadcrumbs */}

      <div
        className="
          border-t border-border
          px-4 py-2.5
          md:hidden
        "
      >
        <AdminBreadcrumbs />
      </div>
    </header>
  );
}
