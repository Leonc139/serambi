import { getOrders } from "@/features/orders/api";
import { useQuery } from "@tanstack/react-query";

export function useOrders() {
    return useQuery({
        queryKey: ["orders"],
        queryFn: getOrders
    })
}