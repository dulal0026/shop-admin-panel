import { pageSizeOptions } from "@/lib/pagination";

import Select from "./Select";

interface PageSizeSelectProps {
  value: number;
  onChange: (pageSize: number) => void;
  options?: readonly number[];
}

export default function PageSizeSelect({ value, onChange, options = pageSizeOptions }: PageSizeSelectProps) {
  const sizes = [...new Set(options.filter((size) => Number.isSafeInteger(size) && size > 0))];

  return (
    <Select
      label="Per page"
      value={String(value)}
      options={sizes.map((size) => ({ value: String(size), label: String(size) }))}
      onChange={(event) => {
        const size = Number(event.target.value);
        if (sizes.includes(size)) onChange(size);
      }}
      className="min-w-20 tabular-nums motion-reduce:transition-none"
    />
  );
}
