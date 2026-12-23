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

export const orderSchema = z.object({
    // kolom untuk daftar: id, total, createdAt
    id: z.number(),
    total: z.number().int(),
    createdAt: z.string()
})

export const orderItemSchema = z.object({
    // productId, name, price, quantity
    productId: z.number(),
    name: z.string(),
    price: z.number().int(),
    imageUrl: z.string(),
    quantity: z.number().int().positive().max(99)
})

export const orderDetailSchema = orderSchema.extend({
    recipient: z.string(),
    phone: z.string(),
    address: z.string(),
    items: z.array(orderItemSchema)
})

export const productInputSchema = z.object({
    name: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1).max(1000),
    price: z.number().int().positive(),
    stock: z.number().int().nonnegative(),
    imageUrl: z.url(),
    categoryId: z.number().int().positive()
})

export const productQuerySchema = z.object({
    q: z.string().trim().default(""),

    // coerce: memaksa mengubah tipe
    category: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().min(1).max(100).default(12),
    skip: z.coerce.number().int().min(0).default(0),
    ids: z.string()
        .regex(/^\d+(,\d+)*$/)
        .transform((value) => value.split(",").map(Number))
        .optional(),
})


/* TYPE */
export type RegisterInput = z.infer<typeof registerSchema>
export type ChangePassword = z.infer<typeof changePasswordSchema>
export type DeleteAccount = z.infer<typeof deleteAccountSchema>

export type Product = z.infer<typeof productSchema>
export type ProductQuery = z.infer<typeof productQuerySchema>
export type ProductInput = z.infer<typeof productInputSchema>
export type Category = z.infer<typeof categorySchema>

export type CheckoutInput = z.infer<typeof checkoutSchema>
export type Order = z.infer<typeof orderSchema>
export type OrderDetail = z.infer<typeof orderDetailSchema>