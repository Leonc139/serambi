import express from "express"
import cors from "cors"
import createTasksRouter from "./routes/tasks";
import { createAuthRouter } from "./routes/auth";
import cookieParser from "cookie-parser";
import { requireAuth } from "./middleware/requireAuth";
import createCategoriesRouter from "./routes/categories";
import createSubtasksRouter from "./routes/subtasks";

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

app.use("/api/auth", createAuthRouter())
app.use("/api/tasks", requireAuth, createTasksRouter())
app.use("/api/categories", requireAuth, createCategoriesRouter())
app.use("/api/subtasks", requireAuth, createSubtasksRouter())

app.use("/api", (_req, res) => {
    res.status(404).json({ message: "Alamat tidak ditemukan" })
})

export default app;