import { Router } from "express";
import { checkoutSchema } from "../schema";
import { CheckoutError, createOrder } from "../storage/orders";

export function createOrderRouter() {
    const router = Router();

    router.post("/", async (req, res) => {
        // 1. bentuk kirimannya benar?
        const result = checkoutSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).json({ message: "Data pesanan tidak valid" })
            return
        }

        try {
            // 2. buat pesanan. userId dari requireAuth, bukan dari browser
            const orderId = await createOrder(res.locals.userId, result.data)
            res.status(201).json({ id: orderId })
        } catch (error) {
            // 3. kesalahan yang boleh ditampilkan, misalnya stok kurang
            if (error instanceof CheckoutError) {
                res.status(400).json({ message: error.message })
                return
            }
            throw error
        }
    })

    return router
}