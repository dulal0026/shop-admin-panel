"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAfterClose?: () => void;
  title: string;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  onAfterClose,
  title,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onAfterClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh]
        w-[calc(100%_-_2rem)]
        max-w-md
        overflow-y-auto
        rounded-modal
        border border-border
        bg-card text-card-foreground
        p-0 shadow-modal
        backdrop:bg-black/60
      "
    >
      {isOpen && (
        <div className="p-6 motion-safe:animate-scale-in">
          <div className="flex items-center justify-between gap-4">
            <h2
              id={titleId}
              className="text-xl font-semibold"
            >
              {title}
            </h2>

            <button
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
              className="
                grid size-9 place-items-center
                rounded-button
                text-muted-foreground
                hover:bg-muted
                focus-visible:outline-2
                focus-visible:outline-ring
              "
            >
              ✕
            </button>
          </div>

          <div className="mt-4">
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
}
