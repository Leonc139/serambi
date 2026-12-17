import { changePassword } from "@/features/auth/api";
import { useMutation } from "@tanstack/react-query";

export function useChangePassword() {
    return useMutation({
        mutationFn: changePassword,
    })
}