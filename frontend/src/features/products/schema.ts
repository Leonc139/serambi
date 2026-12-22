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

export const productInputSchema = productSchema.omit({ id: true }).extend({
    name: z.string().trim().min(1, "Nama produk wajib diisi"),
    description: z.string().trim().min(1, "Deskripsi wajib diisi"),
    price: z.number().int().positive("Harga harus lebih dari 0"),
    stock: z.number().int().nonnegative("Stok tidak boleh negatif"),
    categoryId: z.number().int().positive("Pilih kategori"),
})

export type Product = z.infer<typeof productSchema>
export type ProductInput = z.infer<typeof productInputSchema>
export type Category = z.infer<typeof categorySchema>