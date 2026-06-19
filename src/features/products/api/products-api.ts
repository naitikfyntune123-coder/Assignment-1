import type { Product } from "../types/product";
import { products } from "../data/products";

export const getProducts = async(): Promise<Product[]> => {
    await new Promise((resolve) => setTimeout(resolve,1000));

    return products;
    // return[];
}

// export const getProducts = async () => {
//   throw new Error("API Failed");
// };