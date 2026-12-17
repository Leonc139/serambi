import { deleteAccount } from "@/features/auth/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteAccount() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAccount,
        onSuccess: () => {
            queryClient.setQueryData(["me"], null)
            queryClient.removeQueries({ queryKey: ["tasks"] })
            queryClient.removeQueries({ queryKey: ["categories"] })
        }
    })
}