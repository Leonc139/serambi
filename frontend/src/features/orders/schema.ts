import * as z from "zod"

export const checkoutFormSchema = z.object({
    recipient: z.string().trim().min(1, "Nama penerima wajib diisi").max(100, "Nama maksimal 100 karakter"),
    phone: z.string().trim().min(8, "Nomor telepon minimal 8 karakter").max(20, "Nomor telepon maksimal 20 karakter"),
    address: z.string().trim().min(10, "Alamat minimal 10 karakter, tulis lengkap").max(300, "Alamat maksimal 300 karakter"),
})

export const orderCreatedSchema = z.object({
    id: z.number()
})

export const orderSchema = z.object({
    id: z.number(),
    total: z.number(),
    createdAt: z.string()
})

export const orderItemSchema = z.object({
    productId: z.number(),
    name: z.string(),
    price: z.number(),
    imageUrl: z.string(),
    quantity: z.number()
})

export const orderDetailSchema = orderSchema.extend({
    recipient: z.string(),
    phone: z.string(),
    address: z.string(),
    items: z.array(orderItemSchema)
})

export type CheckoutForm = z.infer<typeof checkoutFormSchema>
export type OrderCreated = z.infer<typeof orderCreatedSchema>
export type Order = z.infer<typeof orderSchema>
export type OrderDetail = z.infer<typeof orderDetailSchema>