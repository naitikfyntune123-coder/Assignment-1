import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../api/products-api";
import { productKeys } from "../lib/query-keys";

export const useProducts = () => {
  return useQuery({
    queryKey: productKeys.all,
    queryFn: getProducts,
    retry:false
  });
};
