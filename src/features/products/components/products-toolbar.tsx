import { Input, Select } from "../../../components/ui";
import { ChevronDown, Search } from "lucide-react";

interface ProductsToolbarProps {
  search: string;
  category: string;
  status: string;

  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onStatusChange: (value: string) => void;

  categories: string[];
}

export const ProductsToolbar = ({
  search,
  category,
  status,
  categories,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
}: ProductsToolbarProps) => {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex-1 min-w-[300px] relative inline-block shadow-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 stroke-1" />
        <Input
          placeholder="Search by name or SKU..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="relative shadow-sm">
        <Select
          value={category}
          onChange={onCategoryChange}
          options={["All Categories", ...categories]}
          className="pr-10"
        />
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-1" />
      </div>

      <div className="relative shadow-sm">
        <Select
          value={status}
          onChange={onStatusChange}
          options={["All Statuses", "Active", "Inactive"]}
          className="pr-10"
        />
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-1" />
      </div>
    </div>
  );
};
