export function isActiveRoute(
  pathname: string,
  href: string
): boolean {
  if (href === "/admin") {
    return pathname === href;
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
}

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent: boolean;
  isLink: boolean;
}

const breadcrumbLabels: Record<string, string> = {
  admin: "Admin",
  products: "Products",
  categories: "Categories",
  orders: "Orders",
  customers: "Customers",
  inventory: "Inventory",
  suppliers: "Suppliers",
  reports: "Reports",
  settings: "Settings",
  create: "Create",
  edit: "Edit",
  profile: "Profile",
};

const linkablePaths = new Set([
  "/admin",
  "/admin/products",
  "/admin/categories",
  "/admin/orders",
  "/admin/customers",
  "/admin/inventory",
  "/admin/suppliers",
  "/admin/reports",
  "/admin/settings",
]);

function formatSegment(segment: string): string {
  if (breadcrumbLabels[segment]) {
    return breadcrumbLabels[segment];
  }

  if (/^\d+$/.test(segment)) {
    return `#${segment}`;
  }

  return segment
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
    )
    .join(" ");
}

export function generateBreadcrumbs(
  pathname: string
): BreadcrumbItem[] {
  const segments = pathname
    .split("/")
    .filter(Boolean);

  return segments.map((segment, index) => {
    const href =
      "/" +
      segments.slice(0, index + 1).join("/");

    const isCurrent =
      index === segments.length - 1;

    return {
      label: formatSegment(segment),
      href,
      isCurrent,
      isLink:
        !isCurrent && linkablePaths.has(href),
    };
  });
}