export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  status: "Active" | "Inactive";
  createdAt: string;
}