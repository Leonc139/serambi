import db from "../db";
import { Category, categorySchema, Product, productSchema } from "../schema";

const column = "id, name, description, price, stock, image_url AS imageUrl, category_id AS categoryId"

export async function listProducts(): Promise<Product[]> {
    const result = await db.execute(`
        SELECT ${column} FROM products ORDER BY id
    `)
    return result.rows.map((row) => productSchema.parse(row))
}

export async function findProduct(id: number): Promise<Product | undefined> {
    const result = await db.execute({
        sql: `SELECT ${column} FROM products WHERE id = ?`,
        args: [id]
    })

    const row = result.rows[0]
    return row ? productSchema.parse(row) : undefined
}

export async function listCategories(): Promise<Category[]> {
    const result = await db.execute(`
        SELECT id, name FROM categories ORDER BY name
    `)
    return result.rows.map((row) => categorySchema.parse(row))
}