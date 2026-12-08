import ThemeSwitcher from "@/components/ui/ThemeSwithcher";

export default function AdminHeader() {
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
          flex-wrap items-center
          justify-between gap-3
          px-4 py-3 sm:px-6
        "
      >
        <div>
          <p className="font-semibold">
            Admin Workspace
          </p>

          <p className="text-xs text-muted-foreground">
            Tree Shop Management
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />

          <div
            className="
              grid size-10 shrink-0
              place-items-center
              rounded-full
              bg-primary
              text-sm font-semibold
              text-primary-foreground
            "
          >
            AD
          </div>
        </div>
      </div>
    </header>
  );
}