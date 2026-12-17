import express from "express"
import { initDb } from "./db";
import path from "node:path";
import app from "./app";

const PORT = Number(process.env.PORT) || 3002;
const frontendDist = path.join(__dirname, "../../frontend/react-ts/dist");

async function start() {
    await initDb();

    app.use(express.static(frontendDist))

    app.get("/{*splat}", (_req, res) => {
        res.sendFile(path.join(frontendDist, "index.html"))
    })

    app.listen(PORT, () => {
        console.log(`server jalan di http://localhost:${PORT}`)
    })
}

start();