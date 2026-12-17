import { login } from "@/features/auth/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: login,
        onSuccess: (user) => {
            queryClient.setQueryData(["me"], user)
        }
    })
}