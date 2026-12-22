import { deleteProduct } from "@/features/products/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteProduct,
        onSuccess: (_data, id) => {
            queryClient.removeQueries({ queryKey: ["products", String(id)] })
            queryClient.invalidateQueries({ queryKey: ["products"] })
        }
    })
}