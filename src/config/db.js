import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const useUrl = !!process.env.DATABASE_URL;

export const pool = new Pool(
  useUrl
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.PGSSL === "false" ? false : { rejectUnauthorized: false },
        max: 10,
      }
    : {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASS || "",
        database: process.env.DB_NAME || "exm08",
        max: 10,
      }
);

export async function pingDb() {
  const client = await pool.connect();
  try {
    await client.query("SELECT 1");
  } finally {
    client.release();
  }
}
