"use client";

import { useState, type FormEvent } from "react";

import Button from "./Button";
import Input from "./Input";

interface PageJumpProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PageJump(props: PageJumpProps) {
  if (props.totalPages <= 7) return null;
  return <PageJumpForm key={props.totalPages} {...props} />;
}

function PageJumpForm({ currentPage, totalPages, onPageChange }: PageJumpProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = value.trim();
    const page = Number(input);

    if (!/^\d+$/.test(input) || !Number.isSafeInteger(page) || page < 1 || page > totalPages) {
      setError(`Enter a whole page number from 1 to ${totalPages}.`);
      return;
    }

    if (page !== currentPage) onPageChange(page);
    setValue("");
    setError("");
  }

  return (
    <form aria-label="Jump to page" onSubmit={handleSubmit} className="flex min-w-0 items-start gap-2">
      <div className="min-w-0 max-w-44 flex-1">
        <Input
          label="Jump to page"
          inputMode="numeric"
          autoComplete="off"
          placeholder={String(currentPage)}
          value={value}
          error={error}
          onChange={(event) => {
            setValue(event.target.value);
            setError("");
          }}
          className="tabular-nums motion-reduce:transition-none"
        />
      </div>
      <Button type="submit" variant="outline" className="mt-6.5 shrink-0">
        Go
      </Button>
    </form>
  );
}
