import * as z from "zod"
import db, { initDb } from "./db"

const KURS = 16000

// hanya field yang kita pakai, sisanya diabaikan Zod
const responseSchema = z.object({
    products: z.array(z.object({
        title: z.string(),
        description: z.string(),
        price: z.number(),
        stock: z.number().int(),
        thumbnail: z.url(),
        category: z.string()
    }))
})

async function seed() {
    await initDb()

    // supaya produk tidak dobel kalau script dijalankan lagi
    const count = await db.execute("SELECT COUNT(*) AS total FROM products")
    if (Number(count.rows[0]?.total) > 0) {
        console.log("Produk sudah ada, seed dilewati")
        return
    }

    const res = await fetch("https://dummyjson.com/products?limit=30")
    if (!res.ok) throw new Error(`Gagal mengambil data: ${res.status}`)
    const { products } = responseSchema.parse(await res.json())

    for (const product of products) {
        await db.execute({
            sql: "INSERT OR IGNORE INTO categories (name) VALUES (?)",
            args: [product.category]
        })
        const category = await db.execute({
            sql: "SELECT id FROM categories WHERE name = ?",
            args: [product.category]
        })

        // dolar ke rupiah, dibulatkan ke ribuan
        const price = Math.round((product.price * KURS) / 1000) * 1000

        await db.execute({
            sql: `INSERT INTO products (name, description, price, stock, image_url, category_id)
                  VALUES (?, ?, ?, ?, ?, ?)`,
            args: [product.title, product.description, price, product.stock, product.thumbnail, Number(category.rows[0]?.id)]
        })
    }

    console.log(`${products.length} produk dimasukkan`)
}

seed()