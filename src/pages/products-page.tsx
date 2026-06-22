import { useProducts } from "../features/products/hooks/use-products";

import { ProductsLoading } from "../features/products/components/products-loading";
import { ProductsError } from "../features/products/components/products-error";
import { ProductsEmpty } from "../features/products/components/products-empty";
import { Table } from "../components/ui";
import { productColumns } from "../features/products/lib/product-columns";
import { useMemo, useState, useEffect, useRef } from "react";
import { ProductsToolbar } from "../features/products/components/products-toolbar";
import { ProductsStats } from "../features/products/components/products-stats";

export const ProductsPage = () => {
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All Categories");

  const [status, setStatus] = useState("All Statuses");

  const [demoMode, setDemoMode] = useState<"data" | "empty" | "loading">(
    "data",
  );

  const previousModeRef = useRef<"data" | "empty">("data")

  useEffect(() => {
    if (demoMode === "loading") {
      const timer = setTimeout(() => {
        setDemoMode(previousModeRef.current);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [demoMode]);

  const { data, isLoading, isError, error, refetch } = useProducts();

  const categories = useMemo(() => {
    return Array.from(new Set((data ?? []).map((product) => product.category)));
  }, [data]);

  const filteredProducts = useMemo(() => {
    if (!data) return [];

    return data.filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const categoryMatch =
        category === "All Categories" || product.category === category;

      const statusMatch =
        status === "All Statuses" || product.status === status;

      return searchMatch && categoryMatch && statusMatch;
    });
  }, [data, search, category, status]);

  const showLoading = demoMode === "loading" || isLoading;

  const showEmpty = demoMode === "empty";

  let content;

  if (showLoading) {
    content = <ProductsLoading />;
  } else if (isError) {
    content = <ProductsError message={error?.message} />
  } else if (showEmpty) {
    content = <ProductsEmpty />;
  } else {
    content = <Table data={filteredProducts} columns={productColumns} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-3 mt-3 pb-6 border-b">
        <div className="text-left">
          <h2 className="text-heading font-semibold">Products</h2>
          <p className="mt-1 text-secondary">
            Manage your catalog, pricing, and availability.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            className="rounded-lg border-2 px-2 py-1 shadow-sm hover:bg-pink-50 cursor-pointer text-sm font-semibold"
            onClick={() =>
              setDemoMode((prev) => (prev === "data" ? "empty" : "data"))
            }
          >
            {demoMode === "data" ? "Empty Data" : "Show Data"}
          </button>

          <button
            className="rounded-lg border-2 px-2 py-1 shadow-sm hover:bg-pink-50 cursor-pointer text=sm font-semibold"
            onClick={() => {
              if (demoMode !== "loading") {
                previousModeRef.current = demoMode
              }
              setDemoMode("loading");
            }}
          >
            Demo loading
          </button>

          <div className="flex justify-end">
            <button
              onClick={() => refetch()}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-100"
            >
              Retry
            </button>
          </div>
        </div>
      </div>

      <ProductsStats products={isError ? undefined : filteredProducts} />
      <ProductsToolbar
        search={search}
        category={category}
        status={status}
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onStatusChange={setStatus}
      />
      {content}
    </div>
  );
};
