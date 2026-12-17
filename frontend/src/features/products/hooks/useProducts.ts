import { getProducts } from "@/features/products/api";
import { useQuery } from "@tanstack/react-query";

export function useProducts() {
    return useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    })
}