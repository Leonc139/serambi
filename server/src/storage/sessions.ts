/*
buat kode acak → tentukan kapan kedaluwarsa → INSERT → kembalikan keduanya
*/
import crypto from "node:crypto";
import db from "../db";
import { userRowSchema } from "./users";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

const sessionUserSchema = userRowSchema.omit({ password_hash: true });

export async function createSession(userId: number) {
    const id = crypto.randomBytes(32).toString("hex");
    const expiresAt = Date.now() + SESSION_DURATION;

    await db.execute({
        sql: "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
        args: [id, userId, expiresAt],
    });

    return { id, expiresAt }
}

export async function deleteSession(id: string) {
    await db.execute({
        sql: "DELETE FROM sessions WHERE id = ?",
        args: [id],
    });

}

export async function findUserBySession(id: string) {
    const result = await db.execute({
        sql: `
            SELECT users.id, users.username, users.email, users.role
            FROM sessions
            JOIN users ON users.id = sessions.user_id
            WHERE sessions.id = ? AND sessions.expires_at > ?
        `,
        args: [id, Date.now()],
    });
    const row = result.rows[0];


    if (!row) return undefined;

    return sessionUserSchema.parse(row);
}

export async function deleteOtherSessions(userId: number, keepSessionId: string) {
    await db.execute({
        sql: "DELETE FROM sessions WHERE user_id = ? AND id != ?",
        args: [userId, keepSessionId],
    });

}