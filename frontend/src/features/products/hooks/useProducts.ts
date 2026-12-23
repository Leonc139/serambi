import { getProducts } from "@/features/products/api";
import type { ProductListParams } from "@/features/products/schema";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useProducts(params: ProductListParams = {}) {
    return useQuery({
        queryKey: ["products", "list", params],
        queryFn: () => getProducts(params),
        placeholderData: keepPreviousData,
    })
}