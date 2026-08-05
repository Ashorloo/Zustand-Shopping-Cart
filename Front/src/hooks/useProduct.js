import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../api/Product";

const useProduct = (slug) => {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => fetchProduct(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
    select: (response) => response.data,
  });
};

export default useProduct;