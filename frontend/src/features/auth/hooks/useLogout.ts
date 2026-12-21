import { logout } from "@/features/auth/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,
        onSuccess: () => {
            queryClient.setQueryData(["me"], null)
            queryClient.removeQueries({ queryKey: ["orders"] })   
        }
    })
}