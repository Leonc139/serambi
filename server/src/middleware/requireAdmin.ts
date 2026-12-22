import { NextFunction, Request, Response } from "express";

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
    if (res.locals.role !== "admin") {
        res.status(403).json({ message: "Hanya untuk admin" })
        return;
    }

    next();
}