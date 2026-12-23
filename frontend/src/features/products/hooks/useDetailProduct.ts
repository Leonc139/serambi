import { getDetailProduct } from "@/features/products/api"
import { useQuery } from "@tanstack/react-query"

export function useDetailProduct(id: string | undefined) {
    return useQuery({
        queryKey: ["products", id],
        queryFn: () => getDetailProduct(id ?? ""),
        enabled: id !== undefined,
        retry: false,
    })
}