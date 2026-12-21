import type { CartItem } from "@/features/cart/store";
import { orderCreatedSchema, orderDetailSchema, orderSchema, type CheckoutForm, type Order, type OrderCreated, type OrderDetail } from "@/features/orders/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod"

const ordersSchema = z.array(orderSchema)

const ORDERS_URL = `${import.meta.env.VITE_API_URL}/orders`

export async function createOrder(input: CheckoutForm & { items: CartItem[] }): Promise<OrderCreated> {
    const response = await request(ORDERS_URL, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(input)
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal membuat pesanan"))

    const data = await response.json()
    return orderCreatedSchema.parse(data)
}

export async function getOrders(): Promise<Order[]> {
    const response = await request(ORDERS_URL)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil pesanan"))

    const data = await response.json()
    return ordersSchema.parse(data)
}

export async function getDetailOrder(id: string): Promise<OrderDetail> {
    const response = await request(`${ORDERS_URL}/${id}`)

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengambil detail pesanan"))

    const data = await response.json()
    return orderDetailSchema.parse(data)
}