import { Router } from "express";
import { categoryExists, createProduct, deleteProduct, findProduct, listCategories, listProducts, updateProduct } from "../storage/products";
import { parseId } from "../lib/parseId";
import { requireAdmin } from "../middleware/requireAdmin";
import { productInputSchema, productQuerySchema } from "../schema";
import { requireAuth } from "../middleware/requireAuth";

export function createProductsRouter() {
    const router = Router();

    router.get("/products", async (req, res) => {
        const result = productQuerySchema.safeParse(req.query)
        if (!result.success) {
            res.status(400).json({ message: "Parameter tidak valid" })
            return
        }

        res.json(await listProducts(result.data))
    })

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

    router.post("/products", requireAuth, requireAdmin, async (req, res) => {
        const result = productInputSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).json({ message: "Data produk tidak valid" })
            return
        }

        // di route POST dan PUT, setelah validasi schema lolos:
        if (!(await categoryExists(result.data.categoryId))) {
            res.status(400).json({ message: "Kategori tidak ditemukan" })
            return
        }

        const product = await createProduct(result.data)
        res.status(201).json(product)
    })

    router.put("/products/:id", requireAuth, requireAdmin, async (req, res) => {
        const id = parseId(req.params.id)
        const result = productInputSchema.safeParse(req.body)

        if (!id || !result.success) {
            res.status(400).json({ message: "Data produk tidak valid" })
            return
        }

        // di route POST dan PUT, setelah validasi schema lolos:
        if (!(await categoryExists(result.data.categoryId))) {
            res.status(400).json({ message: "Kategori tidak ditemukan" })
            return
        }

        const product = await updateProduct(id, result.data)
        if (!product) {
            res.status(404).json({ message: "Produk tidak ditemukan" })
            return
        }

        res.json(product)
    })

    router.delete("/products/:id", requireAuth, requireAdmin, async (req, res) => {
        const id = parseId(req.params.id)

        // 404 kalau id tidak valid atau deleteProduct mengembalikan false
        const deleted = id ? await deleteProduct(id) : false;

        if (!deleted) {
            res.status(404).json({ message: "Produk tidak ditemukan" })
            return;
        }

        // kalau berhasil
        res.status(204).send()
    })

    return router
}