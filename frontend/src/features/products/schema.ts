import * as z from "zod"

export const productSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    price: z.number(),
    stock: z.number(),
    imageUrl: z.url(),
    categoryId: z.number()
})

export const categorySchema = z.object({
    id: z.number(),
    name: z.string()
})

export type Product = z.infer<typeof productSchema>
export type Category = z.infer<typeof categorySchema>