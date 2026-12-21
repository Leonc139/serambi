import { Router } from "express";
import { checkoutSchema } from "../schema";
import { CheckoutError, createOrder, findOrder, listOrders } from "../storage/orders";
import { parseId } from "../lib/parseId";

export function createOrderRouter() {
    const router = Router();

    router.get("/", async (_req, res) => {
        res.json(await listOrders(res.locals.userId))
    })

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

    router.get("/:id", async (req, res) => {
        const id = parseId(req.params.id)
        const order = id ? await findOrder(res.locals.userId, id) : undefined

        if (!order) {
            res.status(404).json({ message: "Detail pesanan tidak ditemukan" })
            return
        }

        res.json(order)
    })

    return router
}