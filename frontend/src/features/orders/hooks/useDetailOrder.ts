import { getDetailOrder } from "@/features/orders/api";
import { useQuery } from "@tanstack/react-query";

export function useDetailOrder(id: string) {
    return useQuery({
        queryKey: ["orders", id],
        queryFn: () => getDetailOrder(id),
        retry: false
    })
}