
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";
import Link from "next/link";

import {
  EllipsisVertical,
  Pencil,
  Archive,
  CircleCheck,
  Copy,
  Trash2,
} from "lucide-react";

import type {
  Product,
  ProductActionHandlers,
} from "@/types/product";

interface ProductActionsProps
  extends ProductActionHandlers {
  product: Product;
  disabled?: boolean;
}

interface MenuPosition {
  top: number;
  left: number;
  width: number;
}

export default function ProductActions({
  product,
  disabled = false,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: ProductActionsProps) {
  const [position, setPosition] =
    useState<MenuPosition | null>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const menuRef =
    useRef<HTMLDivElement>(null);

  const menuId = useId();

  const isOpen = position !== null;

  if (disabled && isOpen) setPosition(null);

  function closeMenu(restoreFocus = false) {
    setPosition(null);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  function toggleMenu() {
    if (isOpen) {
      closeMenu();
      return;
    }

    const trigger = triggerRef.current;

    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();

    const padding = 8;

    const menuWidth = Math.min(
      208,
      window.innerWidth - padding * 2
    );

    const estimatedHeight = 192;

    const spaceBelow =
      window.innerHeight - rect.bottom;

    const openAbove =
      spaceBelow < estimatedHeight + padding &&
      rect.top > spaceBelow;

    const top = openAbove
      ? Math.max(
          padding,
          rect.top - estimatedHeight - padding
        )
      : rect.bottom + padding;

    const left = Math.max(
      padding,
      Math.min(
        rect.right - menuWidth,
        window.innerWidth - menuWidth - padding
      )
    );

    setPosition({
      top,
      left,
      width: menuWidth,
    });
  }

  useEffect(() => {
    if (!isOpen) return;

    menuRef.current
      ?.querySelector<HTMLElement>("a, button")
      ?.focus();

    function handlePointerDown(
      event: PointerEvent
    ) {
      const target = event.target as Node;

      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setPosition(null);
      }
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        event.preventDefault();

        setPosition(null);

        triggerRef.current?.focus();
      }
    }

    function handleViewportChange() {
      setPosition(null);
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "resize",
      handleViewportChange
    );

    window.addEventListener(
      "scroll",
      handleViewportChange,
      true
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "resize",
        handleViewportChange
      );

      window.removeEventListener(
        "scroll",
        handleViewportChange,
        true
      );
    };
  }, [isOpen]);

  const itemClassName = `
    flex w-full cursor-pointer
    items-center gap-3 rounded-md
    px-3 py-2.5 text-left text-sm
    transition-colors hover:bg-muted
    focus-visible:outline-2
    focus-visible:outline-ring
  `;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={`Actions for ${product.name}`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={toggleMenu}
        className="
          grid size-9 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50
          place-items-center rounded-button
          text-muted-foreground
          transition-colors
          hover:bg-muted hover:text-foreground
          focus-visible:outline-2
          focus-visible:outline-ring
        "
      >
        <EllipsisVertical
          aria-hidden="true"
          className="size-5"
        />
      </button>

      {position &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="group"
            aria-label={`Actions for ${product.name}`}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget
                ) &&
                !triggerRef.current?.contains(
                  event.relatedTarget
                )
              ) {
                closeMenu();
              }
            }}
            style={{
              top: position.top,
              left: position.left,
              width: position.width,
            }}
            className="
              fixed z-50 rounded-lg
              border border-border
              bg-card p-1
              text-card-foreground
              shadow-dropdown
              motion-safe:animate-fade-in
            "
          >
            <Link
              href={`/admin/products/${product.id}/edit`}
              onClick={() => closeMenu()}
              className={itemClassName}
            >
              <Pencil
                aria-hidden="true"
                className="size-4"
              />

              Edit Product
            </Link>

            <button
              type="button"
              onClick={() => {
                closeMenu(true);
                onDuplicate(product);
              }}
              className={itemClassName}
            >
              <Copy aria-hidden="true" className="size-4" />
              Duplicate Product
            </button>

            <button
              type="button"
              onClick={() => {
                closeMenu(true);
                onToggleStatus(product);
              }}
              className={itemClassName}
            >
              {product.status === "active" ? (
                <Archive className="size-4" />
              ) : (
                <CircleCheck className="size-4" />
              )}

              {product.status === "active"
                ? "Deactivate"
                : "Activate"}
            </button>

            <div className="my-1 border-t border-border" />

            <button
              type="button"
              onClick={() => {
                closeMenu(true);
                onDelete(product);
              }}
              className={`
                ${itemClassName}
                text-danger hover:bg-danger/10
              `}
            >
              <Trash2
                aria-hidden="true"
                className="size-4"
              />

              Delete Product
            </button>
          </div>,
          document.body
        )}
    </>
  );
}
