"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";

export default function AdminProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const dropdownId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(
      event: PointerEvent
    ) {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(
          event.target
        )
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen]);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setIsOpen(false);
        }
      }}
    >
      {/* Dropdown trigger */}

      <button
        ref={triggerRef}
        type="button"
        aria-label="Administrator account"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        className="
          flex cursor-pointer items-center gap-2
          rounded-button p-1.5
          transition-colors
          hover:bg-muted
          focus-visible:outline-2
          focus-visible:outline-ring
        "
      >
        <div
          className="
            grid size-9 shrink-0
            place-items-center rounded-full
            bg-primary text-primary-foreground
            text-sm font-semibold
          "
        >
          AD
        </div>

        <div className="hidden text-left xl:block">
          <p className="text-sm font-medium">
            Administrator
          </p>

          <p className="text-xs text-muted-foreground">
            Admin
          </p>
        </div>

        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 text-muted-foreground",
            "transition-transform duration-200",
            "motion-reduce:transition-none",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown panel */}

      <div
        id={dropdownId}
        hidden={!isOpen}
        className="
          absolute right-0 top-full z-50
          mt-2 w-60
          max-w-[calc(100vw-2rem)]
          rounded-card border border-border
          bg-card text-card-foreground
          p-1 shadow-lg
          motion-safe:animate-fade-in
        "
      >
        <div className="px-3 py-3">
          <p className="text-sm font-semibold">
            Administrator
          </p>

          <p className="truncate text-xs text-muted-foreground">
            admin@treeshop.com
          </p>
        </div>

        <div className="my-1 border-t border-border" />

        <Link
          href="/admin/settings/profile"
          onNavigate={() => setIsOpen(false)}
          className="
            flex items-center gap-3
            rounded-button px-3 py-2.5
            text-sm hover:bg-muted
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <UserRound
            aria-hidden="true"
            className="size-4"
          />

          My Profile
        </Link>

        <Link
          href="/admin/settings"
          onNavigate={() => setIsOpen(false)}
          className="
            flex items-center gap-3
            rounded-button px-3 py-2.5
            text-sm hover:bg-muted
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <Settings
            aria-hidden="true"
            className="size-4"
          />

          Settings
        </Link>

        <div className="my-1 border-t border-border" />

        <button
          type="button"
          disabled
          title="Authentication is not implemented"
          className="
            flex w-full items-center gap-3
            rounded-button px-3 py-2.5
            text-left text-sm text-danger
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <LogOut
            aria-hidden="true"
            className="size-4"
          />

          Logout
        </button>
      </div>
    </div>
  );
}