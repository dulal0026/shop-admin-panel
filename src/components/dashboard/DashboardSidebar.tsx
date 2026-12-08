const menuItems = [
  { label: "Overview", icon: "▦" },
  { label: "Products", icon: "📦" },
  { label: "Orders", icon: "🛒" },
  { label: "Customers", icon: "👥" },
  { label: "Inventory", icon: "▤" },
  { label: "Settings", icon: "⚙" },
];

export default function DashboardSidebar() {
  return (
    <aside
      className="
        sticky top-0 hidden h-dvh
        w-sidebar shrink-0
        flex-col border-r border-border
        bg-card lg:flex
      "
    >
      <div
        className="
          flex h-header shrink-0 items-center
          border-b border-border px-gutter
        "
      >
        <h2 className="text-xl font-bold text-primary">
          🌿 Tree Shop
        </h2>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 overflow-y-auto p-4"
      >
        <p
          className="
            mb-3 px-3 text-caption
            font-medium uppercase
            tracking-label text-muted-foreground
          "
        >
          Management
        </p>

        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <div
              key={item.label}
              aria-current={
                index === 0 ? "page" : undefined
              }
              className={
                index === 0
                  ? `
                    flex items-center gap-3
                    rounded-button bg-primary/10
                    px-3 py-3 text-sm
                    font-medium text-primary
                  `
                  : `
                    flex items-center gap-3
                    rounded-button px-3 py-3
                    text-sm text-muted-foreground
                  `
              }
            >
              <span
                aria-hidden="true"
                className="w-5 text-center"
              >
                {item.icon}
              </span>

              {item.label}
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-border p-4">
        <p className="text-sm font-medium">
          Administrator
        </p>

        <p className="text-xs text-muted-foreground">
          Admin Workspace
        </p>
      </div>
    </aside>
  );
}