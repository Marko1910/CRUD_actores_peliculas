import dotenv from "dotenv";
import app from "./src/app.js";
import { pingDb } from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await pingDb();
    console.log("Conexion a PostgreSQL OK");
  } catch (err) {
    console.warn("Aviso: no se pudo conectar a PostgreSQL al arrancar:", err.message);
    console.warn("Revisa tu .env (DATABASE_URL o DB_*) y que el servicio Postgres este corriendo.");
  }

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

start();
