export interface AdminNavigationItem {
  label: string;
  href: string;
  icon: string;
}

export const adminNavigation: AdminNavigationItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: "▦",
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: "📦",
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: "▤",
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: "🛒",
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: "👥",
  },
  {
    label: "Inventory",
    href: "/admin/inventory",
    icon: "▣",
  },
  {
    label: "Reports",
    href: "/admin/reports",
    icon: "▥",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: "⚙",
  },
];