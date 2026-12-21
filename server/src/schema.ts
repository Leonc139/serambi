import * as z from "zod"

export const registerSchema = z.object({
    username: z.string().min(3),
    email: z.email(),
    password: z.string().min(8)
})

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1)
})

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8)
})

export const deleteAccountSchema = z.object({ password: z.string().min(1) })

export const categorySchema = z.object({
    id: z.number(),
    name: z.string()
})

export const productSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    price: z.number().int(),
    stock: z.number().int(),
    imageUrl: z.url(),
    categoryId: z.number()
})

export const checkoutSchema = z.object({
    recipient: z.string().trim().min(1).max(100),
    phone: z.string().trim().min(8).max(20),
    address: z.string().trim().min(10).max(300),
    items: z.array(z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().positive().max(99)
    })).min(1)
})

/* TYPE */
export type RegisterInput = z.infer<typeof registerSchema>
export type ChangePassword = z.infer<typeof changePasswordSchema>
export type DeleteAccount = z.infer<typeof deleteAccountSchema>
export type Category = z.infer<typeof categorySchema>
export type Product = z.infer<typeof productSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>