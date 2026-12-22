import { createProduct } from "@/features/products/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] })
        }
    })
}