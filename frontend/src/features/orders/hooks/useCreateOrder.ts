import { useCart } from "@/features/cart/store";
import { createOrder } from "@/features/orders/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateOrder() {
    const queryClient = useQueryClient();
    const clear = useCart((state) => state.clear);

    return useMutation({
        mutationFn: createOrder,
        onSuccess: () => {
            clear()
            queryClient.invalidateQueries({ queryKey: ["products"] })
            queryClient.invalidateQueries({ queryKey: ["orders"] })
        }
    })
}