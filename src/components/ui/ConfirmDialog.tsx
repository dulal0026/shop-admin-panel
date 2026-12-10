"use client";

import { TriangleAlert } from "lucide-react";

import Modal from "./Modal";
import Button from "./Button";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  warning?: string;
  onConfirm: () => void;
  onCancel: () => void;
  onAfterClose?: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  warning,
  onConfirm,
  onCancel,
  onAfterClose,
}: ConfirmDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onClose={onCancel}
      onAfterClose={onAfterClose}
    >
      <div className="space-y-4">
        <div
          className="
            grid size-12 place-items-center
            rounded-full bg-danger/10
            text-danger
          "
        >
          <TriangleAlert
            aria-hidden="true"
            className="size-6"
          />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        {warning && (
          <div
            className="
              rounded-lg border
              border-warning/30
              bg-warning/10 p-3
              text-sm text-foreground
            "
          >
            {warning}
          </div>
        )}

        <div
          className="
            flex flex-col-reverse gap-2
            border-t border-border pt-4
            sm:flex-row sm:justify-end
          "
        >
          <Button
            variant="outline"
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>

          <Button
            variant="danger"
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
