import { Router } from "express";
import { changePasswordSchema, deleteAccountSchema, loginSchema, registerSchema } from "../schema";
import { deleteAccount, findPasswordHashById, findUserByEmail, insertUser, updatePassword, userExists } from "../storage/users";
import { verifyPassword } from "../lib/password";
import { createSession, deleteOtherSessions, deleteSession, findUserBySession } from "../storage/sessions";
import { clearAttempts, countRecentAttempt, MAX_ATTEMPTS, recordFailedAttempt } from "../storage/loginAttempts";
import { requireAuth } from "../middleware/requireAuth";

export function createAuthRouter() {
    const router = Router();

    router.post("/register", async (req, res) => {
        // memeriksa isi body: apakah bentuknya sesuai schema
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        if (await userExists(result.data.email, result.data.username)) {
            res.status(409).json({ message: "Email atau username sudah dipakai" })
            return;
        }

        const newUser = await insertUser(result.data);

        res.status(201).json(newUser)
    })

    router.post("/login", async (req, res) => {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const { email, password } = result.data;

        if (await countRecentAttempt(email) >= MAX_ATTEMPTS) {
            res.status(429).json({ message: "Terlalu banyak percobaan. Coba lagi dalam 15 menit" })
            return;
        }

        const user = await findUserByEmail(email);

        if (!user || !verifyPassword(password, user.password_hash)) {
            await recordFailedAttempt(email);
            res.status(401).json({ message: "Email atau password salah" });
            return;
        }

        await clearAttempts(email);

        const session = await createSession(user.id);

        res.cookie("session_id", session.id, {
            httpOnly: true,
            sameSite: "lax",
            expires: new Date(session.expiresAt),
            secure: process.env.NODE_ENV === "production"
        });

        res.status(200).json({
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        });
    })

    router.post("/logout", async (req, res) => {
        const sessionId = req.cookies.session_id;

        if (sessionId) {
            await deleteSession(sessionId);
        }

        res.clearCookie("session_id");
        res.status(204).send();
    })

    router.get("/me", async (req, res) => {
        const sessionId = req.cookies.session_id;
        const user = sessionId ? await findUserBySession(sessionId) : undefined;

        if (!user) {
            res.status(401).json({ message: "Belum login" })
            return;
        }

        res.status(200).json(user);
    })

    router.put("/password", requireAuth, async (req, res) => {
        const result = changePasswordSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const { currentPassword, newPassword } = result.data;
        const userId = res.locals.userId;
        const hash = await findPasswordHashById(userId);

        if (!hash || !verifyPassword(currentPassword, hash)) {
            res.status(401).json({ message: "Password lama salah" });
            return;
        }

        if (currentPassword === newPassword) {
            res.status(400).json({ message: "Password baru harus berbeda" });
            return;
        }

        await updatePassword(userId, newPassword);

        await deleteOtherSessions(userId, req.cookies.session_id);

        res.status(204).send();
    })

    router.delete("/account", requireAuth, async (req, res) => {
        const result = deleteAccountSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const { password } = result.data;
        const userId = res.locals.userId;
        const hash = await findPasswordHashById(userId);

        if (!hash || !verifyPassword(password, hash)) {
            res.status(401).json({ message: "Password salah" });
            return;
        }

        await deleteAccount(userId);
        res.clearCookie("session_id");

        res.status(204).send();
    })

    return router;
}