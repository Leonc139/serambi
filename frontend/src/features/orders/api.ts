import type { CartItem } from "@/features/cart/store";
import { orderCreatedSchema, type CheckoutForm, type OrderCreated } from "@/features/orders/schema";
import { errorMessage, request } from "@/lib/request";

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