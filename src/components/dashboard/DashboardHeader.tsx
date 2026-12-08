import ThemeSwitcher from
  "@/components/ui/ThemeSwithcher";

export default function DashboardHeader() {
  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-border bg-card
      "
    >
      <div
        className="
          flex min-h-header flex-wrap
          items-center justify-between
          gap-3 px-4 py-3 sm:px-gutter
        "
      >
        <div>
          <p className="font-semibold lg:hidden">
            🌿 Tree Shop
          </p>

          <p className="hidden font-semibold lg:block">
            Admin Dashboard
          </p>

          <p className="text-xs text-muted-foreground">
            Management Console
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />

          <div
            aria-label="Administrator"
            className="
              grid size-10 shrink-0
              place-items-center rounded-full
              bg-primary text-sm font-semibold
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