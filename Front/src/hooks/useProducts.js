import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/Product";

const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5,
    select: (response) => response.data.products,
  });
};

export default useProducts;