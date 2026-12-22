import { NextFunction, Request, Response } from "express";
import { findUserBySession } from "../storage/sessions";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const sessionId = req.cookies.session_id;
    const user = sessionId ? await findUserBySession(sessionId) : undefined;

    if (!user) {
        res.status(401).json({ message: "Belum login" })
        return;
    }

    // titipkan id user untuk dipakai route
    res.locals.userId = user.id;
    res.locals.role = user.role;

    next();
}