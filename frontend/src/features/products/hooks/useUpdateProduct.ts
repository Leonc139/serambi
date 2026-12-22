import { updateProduct } from "@/features/products/api";
import type { ProductInput } from "@/features/products/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, input }: { id: number, input: ProductInput }) => updateProduct(id, input),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] })
        }
    })
}