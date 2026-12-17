import db from "../db";

export const MAX_ATTEMPTS = 5;
const WINDOW = 15 * 60 * 1000; // 15 menit

export async function recordFailedAttempt(email: string) {
    await db.execute({
        sql: "INSERT INTO login_attempts (email, attempted_at) VALUES (?, ?)",
        args: [email, Date.now()],
    });
}

export async function countRecentAttempt(email: string): Promise<number> {
    const result = await db.execute({
        sql: "SELECT COUNT(*) AS total FROM login_attempts WHERE email = ? AND attempted_at > ?",
        // Date.now() - WINDOW = batas waktu mulai dihitung
        args: [email, Date.now() - WINDOW],
    });

    return Number(result.rows[0].total);
}

export async function clearAttempts(email: string) {
    await db.execute({
        sql: "DELETE FROM login_attempts WHERE email = ?",
        args: [email],
    });
}