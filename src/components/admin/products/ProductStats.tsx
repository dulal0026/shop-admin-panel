import {
  Package,
  CircleCheck,
  TriangleAlert,
  PackageX,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

import type { Product } from "@/types/product";

interface ProductStatsProps {
  products: Product[];
}

export default function ProductStats({
  products,
}: ProductStatsProps) {
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.status === "active"
  ).length;

  const lowStockProducts = products.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= product.reorderLevel
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  ).length;

  const statistics = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: <Package className="size-5" />,
    },
    {
      title: "Active Products",
      value: activeProducts,
      icon: <CircleCheck className="size-5" />,
    },
    {
      title: "Low Stock",
      value: lowStockProducts,
      icon: <TriangleAlert className="size-5" />,
    },
    {
      title: "Out of Stock",
      value: outOfStockProducts,
      icon: <PackageX className="size-5" />,
    },
  ];

  return (
    <section
      aria-label="Product statistics"
      className="
        grid grid-cols-1 gap-4
        xs:grid-cols-2
        xl:grid-cols-4
      "
    >
      {statistics.map((item) => (
        <StatCard
          key={item.title}
          {...item}
        />
      ))}
    </section>
  );
}