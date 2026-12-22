import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";
import { requireAuth } from "./middleware/requireAuth";
import { createAuthRouter } from "./routes/auth";
import { createProductsRouter } from "./routes/products";
import { createOrderRouter } from "./routes/orders";
import { requireAdmin } from "./middleware/requireAdmin";

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

app.use("/api/auth", createAuthRouter())
app.use("/api", createProductsRouter())
app.use("/api/orders", requireAuth, createOrderRouter())

app.get("/api/admin/ping", requireAuth, requireAdmin, (_req, res) => {
    res.json({ ok: true })
})

app.use("/api", (_req, res) => {
    res.status(404).json({ message: "Alamat tidak ditemukan" })
})

export default app;