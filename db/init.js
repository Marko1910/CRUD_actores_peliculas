import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "../src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const withSeed = args.includes("--seed");

async function runFile(name) {
  const sql = await fs.readFile(path.join(__dirname, name), "utf8");
  await pool.query(sql);
  console.log(`Ejecutado: ${name}`);
}

(async () => {
  try {
    await runFile("schema.sql");
    if (withSeed) await runFile("seed.sql");
    console.log("DB inicializada.");
  } catch (err) {
    console.error("Error inicializando DB:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
