import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import type { ColumnDef } from "@tanstack/react-table";
import { getPaginationRowModel } from "@tanstack/react-table";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";

interface TableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
}

export function Table<TData>({ data, columns }: TableProps<TData>) {
  const [pagination, setPagination] = useState(() => ({
    pageIndex: Number(localStorage.getItem("pageIndex") ?? 0),
    pageSize: 5,
  }));

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    state: {
      pagination,
    },

    onPaginationChange: setPagination,

    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  useEffect(() => {
    localStorage.setItem("pageIndex", pagination.pageIndex.toString());
  }, [pagination.pageIndex]);

  return (
    <div className="overflow-hidden rounded-card border border-border bg-white rounded-2xl shadow-lg">
      <table className="w-full ">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-border">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-sm font-medium text-secondary"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b border-border text-left">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-4">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-end gap-2 p-4">
        <span>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>

        <div className="relative inline-block">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="rounded border px-3 py-1 pl-8"
          >
            Previous
          </button>
          <ChevronLeft className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
        </div>

        <div className="relative inline-block">
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="rounded border px-3 py-1 pr-8"
          >
            Next
          </button>
          <ChevronRight className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2" />
        </div>
      </div>
    </div>
  );
}
