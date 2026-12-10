"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
} from "react";

import Image from "next/image";

import {
  ImagePlus,
  Trash2,
  Upload,
} from "lucide-react";

import Button from "@/components/ui/Button";

interface ProductImageUploadProps {
  value: string;
  onChange: (value: string) => void;
}

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const maxFileSize = 2 * 1024 * 1024;

export default function ProductImageUpload({
  value,
  onChange,
}: ProductImageUploadProps) {
  const inputRef =
    useRef<HTMLInputElement>(null);

  const readerRef =
    useRef<FileReader | null>(null);

  const [error, setError] = useState("");
  const [isReading, setIsReading] = useState(false);

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    setError("");

    if (!allowedTypes.includes(file.type)) {
      setError("Select a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > maxFileSize) {
      setError("Image size must not exceed 2 MB.");
      return;
    }

    readerRef.current?.abort();

    const reader = new FileReader();

    readerRef.current = reader;

    setIsReading(true);

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }

      setIsReading(false);
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
      setIsReading(false);
    };

    reader.onabort = () => {
      setIsReading(false);
    };

    reader.readAsDataURL(file);
  }

  function handleRemove() {
    readerRef.current?.abort();
    onChange("");
    setError("");
  }

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div
          className="
            flex flex-col gap-4
            rounded-card border border-border p-4
            sm:flex-row sm:items-center
          "
        >
          <div
            className="
              relative aspect-square w-full
              shrink-0 overflow-hidden
              rounded-lg bg-muted sm:w-32
            "
          >
            <Image
              src={value}
              alt="Selected product preview"
              fill
              unoptimized
              sizes="(max-width: 639px) 100vw, 128px"
              className="object-contain"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <p className="text-sm font-medium">
              Product image selected
            </p>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={isReading}
                onClick={() => inputRef.current?.click()}
              >
                <Upload className="size-4" />
                Replace
              </Button>

              <Button
                variant="danger"
                size="sm"
                onClick={handleRemove}
              >
                <Trash2 className="size-4" />
                Remove
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={isReading}
          onClick={() => inputRef.current?.click()}
          className="
            flex w-full cursor-pointer
            flex-col items-center justify-center
            gap-3 rounded-card
            border-2 border-dashed border-input
            bg-background p-8
            transition-colors
            hover:border-primary hover:bg-primary/5
            focus-visible:outline-2
            focus-visible:outline-ring
            disabled:opacity-50
          "
        >
          <ImagePlus
            aria-hidden="true"
            className="size-10 text-muted-foreground"
          />

          <span className="text-sm font-medium">
            {isReading
              ? "Reading image..."
              : "Click to select product image"}
          </span>

          <span className="text-xs text-muted-foreground">
            JPG, PNG or WebP — Maximum 2 MB
          </span>
        </button>
      )}

      {error && (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}