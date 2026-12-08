"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const themes = [
  {
    value: "light",
    label: "Light",
    icon: "☀",
  },
  {
    value: "dark",
    label: "Dark",
    icon: "☾",
  },
  {
    value: "system",
    label: "System",
    icon: "▣",
  },
] as const;

const subscribe = () => () => {};

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-10 w-32 rounded-button bg-muted"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Appearance"
      className="
        inline-flex items-center gap-1
        rounded-button border border-border
        bg-muted p-1
      "
    >
      {themes.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-label={`${item.label} theme`}
          aria-pressed={theme === item.value}
          title={`${item.label} theme`}
          onClick={() => setTheme(item.value)}
          className={cn(
            [
              "grid size-9 place-items-center",
              "rounded-md text-lg",
              "transition-colors",
              "focus-visible:outline-2",
              "focus-visible:outline-ring",
            ],

            theme === item.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-card"
          )}
        >
          <span aria-hidden="true">
            {item.icon}
          </span>
        </button>
      ))}
    </div>
  );
}
