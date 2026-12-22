import * as z from "zod"

export const userSchema = z.object({
    id: z.number(),
    username: z.string(),
    email: z.string(),
    role: z.string()
})

export const registerSchema = z.object({
    username: z.string().min(3, "Username minimal 3 karakter"),
    email: z.email("Format email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter")
})

export const loginSchema = z.object({
    email: z.email("Format email tidak valid"),
    password: z.string().min(1, "Password wajib diisi")
})

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Password lama wajib diisi"),
    newPassword: z.string().min(8, "Password baru minimal 8 karakter"),
    confirmPassword: z.string().min(1, "Ulangi password baru")
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Password tidak sama",
    path: ["confirmPassword"]
})

export const deleteAccountSchema = z.object({ password: z.string().min(1, "Password wajib diisi") })

export type User = z.infer<typeof userSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>