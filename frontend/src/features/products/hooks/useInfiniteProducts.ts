import { getProducts } from "@/features/products/api";
import type { ProductListParams } from "@/features/products/schema";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

export function useInfiniteProducts(params: Omit<ProductListParams, "skip">) {
    return useInfiniteQuery({
        queryKey: ["products", "list", "infinite", params],
        queryFn: ({ pageParam }) => getProducts({ ...params, skip: pageParam }),
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
            const loaded = allPages.reduce((sum, page) => sum + page.products.length, 0)
            return loaded < lastPage.total ? loaded : undefined
        },
        placeholderData: keepPreviousData,
    })
}