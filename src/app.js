import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import actorRoutes from "./routes/actor.routes.js";
import peliculaRoutes from "./routes/pelicula.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(ROOT, "uploads")));
app.use(express.static(path.join(ROOT, "public")));

app.use("/api/actores", actorRoutes);
app.use("/api/peliculas", peliculaRoutes);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/*", notFound);
app.use(errorHandler);

export default app;
