import type { Transaction } from "@libsql/client";
import * as z from "zod";
import db from "../db";
import type { CheckoutInput } from "../schema";

// kesalahan yang pesannya boleh ditampilkan ke pengguna
export class CheckoutError extends Error { }

const productRowSchema = z.object({ name: z.string(), price: z.number() })

type OrderLine = { productId: number, name: string, price: number, quantity: number }

// ambil stok satu produk, kembalikan data untuk dicatat di pesanan
async function takeStock(tx: Transaction, productId: number, quantity: number): Promise<OrderLine> {
    const result = await tx.execute({
        sql: "SELECT name, price FROM products WHERE id = ?",
        args: [productId]
    })
    const row = result.rows[0]
    if (!row) throw new CheckoutError("Ada produk yang sudah tidak tersedia")

    const { name, price } = productRowSchema.parse(row)

    // hanya berkurang kalau stoknya cukup
    const update = await tx.execute({
        sql: "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
        args: [quantity, productId, quantity]
    })
    if (update.rowsAffected === 0) throw new CheckoutError(`Stok ${name} tidak cukup`)

    return { productId, name, price, quantity }
}

export async function createOrder(userId: number, input: CheckoutInput): Promise<number> {
    const tx = await db.transaction("write")

    try {
        // 1. ambil stok tiap barang
        const lines: OrderLine[] = []
        for (const item of input.items) {
            lines.push(await takeStock(tx, item.productId, item.quantity))
        }

        // 2. hitung total harga
        const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0)

        // 3. simpan pesanan
        const order = await tx.execute({
            sql: `INSERT INTO orders (user_id, total, recipient, phone, address, created_at)
                  VALUES (?, ?, ?, ?, ?, ?)`,
            args: [userId, total, input.recipient, input.phone, input.address, new Date().toISOString()]
        })
        const orderId = Number(order.lastInsertRowid)

        // 4. simpan isi pesanan
        for (const line of lines) {
            await tx.execute({
                sql: `INSERT INTO order_items (order_id, product_id, name, price, quantity)
                      VALUES (?, ?, ?, ?, ?)`,
                args: [orderId, line.productId, line.name, line.price, line.quantity]
            })
        }

        await tx.commit()
        return orderId
    } catch (error) {
        await tx.rollback()
        throw error
    } finally {
        tx.close()
    }
}