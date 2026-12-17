import { register } from "@/features/auth/api";
import { useMutation } from "@tanstack/react-query";

export function useRegister() {
    return useMutation({
        mutationFn: register,
    })
}