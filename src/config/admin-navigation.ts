import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  Warehouse,
  ChartNoAxesCombined,
  Settings,
  Truck,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const adminNavigation: AdminNavigationItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: Layers,
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: Users,
  },
  {
    label: "Inventory",
    href: "/admin/inventory",
    icon: Warehouse,
  },
  {
    label: "Suppliers",
    href: "/admin/suppliers",
    icon: Truck,
  },
  {
    label: "Reports",
    href: "/admin/reports",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];