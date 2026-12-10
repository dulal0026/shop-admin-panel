import {
  Package,
  CircleCheck,
  CirclePause,
  TriangleAlert,
  PackageX,
  Boxes,
  Tag,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";
import { formatCurrency, formatNumber } from "@/lib/formatters";
import { getProductStatistics } from "@/lib/product-statistics";

import type { Product } from "@/types/product";

interface ProductStatsProps {
  products: Product[];
}

export default function ProductStats({
  products,
}: ProductStatsProps) {
  const {
    totalProducts,
    activeProducts,
    inactiveProducts,
    lowStockProducts,
    outOfStockProducts,
    totalAvailableStock,
    potentialRetailValue,
  } = getProductStatistics(products);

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
      title: "Inactive Products",
      value: inactiveProducts,
      icon: <CirclePause className="size-5" />,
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
    {
      title: "Available Stock",
      value: formatNumber(totalAvailableStock),
      icon: <Boxes className="size-5" />,
    },
    {
      title: "Potential Retail Value",
      value: formatCurrency(potentialRetailValue),
      icon: <Tag className="size-5" />,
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
