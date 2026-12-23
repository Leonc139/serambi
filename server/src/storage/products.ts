import db from "../db";
import { Category, categorySchema, Product, ProductInput, ProductQuery, productSchema } from "../schema";

const column = "id, name, description, price, stock, image_url AS imageUrl, category_id AS categoryId"

export async function listProducts(query: ProductQuery): Promise<{ products: Product[]; total: number }> {
    const conditions: string[] = []
    const args: (string | number)[] = []

    if (query.q) {
        conditions.push("name LIKE ?")
        args.push(`%${query.q}%`)
    }
    if (query.category) {
        conditions.push("category_id = ?")
        args.push(query.category)
    }

    if (query.ids) {
        conditions.push(`id IN (${query.ids.map(() => "?").join(", ")})`)
        args.push(...query.ids)
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""

    const [list, count] = await Promise.all([
        db.execute({
            sql: `SELECT ${column} FROM products ${where} ORDER BY id LIMIT ? OFFSET ?`,
            args: [...args, query.limit, query.skip],
        }),
        db.execute({
            sql: `SELECT COUNT(*) AS total FROM products ${where}`,
            args,
        }),
    ])

    return {
        products: list.rows.map((row) => productSchema.parse(row)),
        total: Number(count.rows[0]?.total ?? 0),
    }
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

export async function createProduct(input: ProductInput): Promise<Product> {
    const result = await db.execute({
        sql: "INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)",
        args: [input.name, input.description, input.price, input.stock, input.imageUrl, input.categoryId]
    })

    const productId = Number(result.lastInsertRowid)
    const product = await findProduct(productId)
    return product!
}

// tanpa partial karena tidak mengubah 1 isian
export async function updateProduct(id: number, data: ProductInput): Promise<Product | undefined> {
    const result = await db.execute({
        sql: `UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ?, category_id = ? WHERE id = ?`,
        args: [data.name, data.description, data.price, data.stock, data.imageUrl, data.categoryId, id]
    })

    if (result.rowsAffected === 0) return undefined
    return findProduct(id)
}

export async function deleteProduct(id: number): Promise<boolean> {
    const result = await db.execute({ sql: "DELETE FROM products WHERE id = ?", args: [id] })
    return result.rowsAffected > 0
}

export async function categoryExists(id: number): Promise<boolean> {
    const result = await db.execute({
        sql: "SELECT name FROM categories WHERE id = ?",
        args: [id],
    })
    return result.rows.length > 0
}