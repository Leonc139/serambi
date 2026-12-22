import db from "../db";
import { hashPassword } from "../lib/password";
import { RegisterInput } from "../schema";
import * as z from "zod";

export const userRowSchema = z.object({
    id: z.number(),
    username: z.string(),
    email: z.email(),
    password_hash: z.string(),
    role: z.string()
})

export async function userExists(email: string, username: string): Promise<boolean> {
    const result = await db.execute({
        sql: "SELECT id FROM users WHERE email = ? OR username = ?",
        args: [email, username],
    });
    return result.rows.length > 0;
}

export async function insertUser(input: RegisterInput) {
    const result = await db
        .execute({
            sql: "INSERT INTO users (email, username, password_hash) VALUES (?, ?, ?)",
            args: [input.email, input.username, hashPassword(input.password)]
        })

    return {
        id: Number(result.lastInsertRowid),
        username: input.username,
        email: input.email,
        role: "customer"
    }
}

export async function findUserByEmail(email: string) {
    const result = await db.execute({
        sql: "SELECT id, username, email, password_hash, role FROM users WHERE email = ?",
        args: [email]
    })
    const row = result.rows[0];
    if (!row) return undefined

    return userRowSchema.parse(row);
}

export async function findPasswordHashById(id: number) {
    const result = await db.execute({
        sql: "SELECT password_hash FROM users WHERE id = ?",
        args: [id]
    })
    const row = result.rows[0];
    if (!row) return undefined

    return z.string().parse(row.password_hash);
}

export async function updatePassword(id: number, newPassword: string) {
    await db.execute({
        sql: "UPDATE users SET password_hash = ? WHERE id = ?",
        args: [hashPassword(newPassword), id]
    })
}

export async function deleteAccount(userId: number) {
    await db.batch([
        { sql: "DELETE FROM sessions WHERE user_id = ?", args: [userId] },

        // cari email milik pengguna dengan id ini, lalu hapus semua catatan percobaan login atas email itu
        { sql: "DELETE FROM login_attempts WHERE email = (SELECT email FROM users WHERE id = ?)", args: [userId] },

        { sql: "DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE user_id = ?)", args: [userId] },
        { sql: "DELETE FROM orders WHERE user_id = ?", args: [userId] },
        { sql: "DELETE FROM users WHERE id = ?", args: [userId] }
    ], "write")
}