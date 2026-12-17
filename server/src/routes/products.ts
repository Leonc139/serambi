import { Router } from "express";
import { findProduct, listCategories, listProducts } from "../storage/products";
import { parseId } from "../lib/parseId";

export function createProductsRouter() {
    const router = Router();

    router.get("/products", async (_req, res) => [
        res.json(await listProducts())
    ])

    router.get("/products/:id", async (req, res) => {
        const id = parseId(req.params.id)
        const product = id ? await findProduct(id) : undefined

        if (!product) {
            res.status(404).json({ message: "Produk tidak ditemukan" })
            return
        }

        res.json(product)
    })

    router.get("/categories", async (_req, res) => {
        res.json(await listCategories())
    })

    return router
}