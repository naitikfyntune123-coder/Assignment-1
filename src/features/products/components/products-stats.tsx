import type { Product } from "../types/product";
import { useMemo } from "react";
import { StatsCard } from "../../../components/ui";

interface ProductsStatsProps {
  products?: Product[];
}

export const ProductsStats = ({ products }: ProductsStatsProps) => {
  const stats = useMemo(() => {

    if (!products) {
      return {
        total: "----",
        active: "----",
        inactive: "----",
        categories: "----",
      }
    }

    let active = 0;
    let inactive = 0;
    let categories = new Set<string>();

    for (const product of products) {
      if (product.status === "Active") {
        active++;
      } else {
        inactive++;
      }
      categories.add(product.category);
    }

    return {
      total: products.length,
      active,
      inactive,
      categories: categories.size,
    };
  }, [products]);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Total Products" value={stats.total} />

      <StatsCard title="Active Products" value={stats.active} />

      <StatsCard title="Inactive Products" value={stats.inactive} />

      <StatsCard title="Categories" value={stats.categories} />
    </div>
  );
};
