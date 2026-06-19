import type { ColumnDef } from "@tanstack/react-table";

import type { Product } from "../types/product";

import { Badge } from "../../../components/ui";

export const productColumns: ColumnDef<Product>[] = [
  {
    header: "Product Name",
    cell: ({ row }) => {
      const product = row.original;

      return (
        <div>
          <p className="font-medium">
            {product.name}
          </p>

          <p className="text-sm text-secondary">
            {product.sku}
          </p>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ getValue }) => {
      const price = getValue<number>();

      return(
        <span className="font-semibold">
        { price > 0
        ? `$${price.toFixed(2)}`
        : "—"
        }
        </span>
      )
    },
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <Badge
        status={
          getValue<"Active" | "Inactive">()
        }
      />
    ),
  },

  {
    accessorKey: "createdAt",
    header: "Created Date",
    cell: ({ getValue }) => {
      return new Date(
        getValue<string>()
      ).toLocaleDateString(
        "en-us",
        {
          month:"short",
          day:"numeric",
          year:"numeric"
        }
      );
    },
  },
];