"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Sprout, X } from "lucide-react";

import AdminNavigation from "@/components/admin/layout/AdminNavigation";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSidebar({
  isOpen,
  onClose,
}: MobileSidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-admin-sidebar"
      aria-label="Mobile admin navigation"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-0
        h-dvh max-h-none
        w-full max-w-none
        overflow-hidden
        bg-transparent p-0
        text-foreground
        backdrop:bg-black/50
        lg:hidden
      "
    >
      {isOpen && (
        <div
          className="
            flex h-full w-sidebar
            max-w-[85vw] flex-col
            border-r border-border
            bg-card text-card-foreground
            shadow-2xl
            motion-safe:animate-drawer-in
          "
        >
          {/* Drawer header */}

          <div
            className="
              flex h-header shrink-0
              items-center justify-between
              border-b border-border px-4
            "
          >
            <Link
              href="/admin"
              onClick={onClose}
              className="flex min-w-0 items-center gap-2"
            >
              <div
                className="
                  grid size-9 shrink-0
                  place-items-center rounded-lg
                  bg-primary text-primary-foreground
                "
              >
                <Sprout
                  aria-hidden="true"
                  className="size-5"
                />
              </div>

              <span className="truncate text-lg font-bold text-primary">
                Tree Shop
              </span>
            </Link>

            <button
              type="button"
              aria-label="Close navigation"
              onClick={onClose}
              autoFocus
              className="
                grid size-9 shrink-0
                place-items-center rounded-button
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
                focus-visible:outline-2
                focus-visible:outline-ring
              "
            >
              <X
                aria-hidden="true"
                className="size-5"
              />
            </button>
          </div>

          {/* Shared navigation */}

          <AdminNavigation
            onNavigate={onClose}
          />

          {/* Profile */}

          <div className="shrink-0 border-t border-border p-4">
            <div className="flex items-center gap-3">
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
        </div>
      )}
    </dialog>
  );
}