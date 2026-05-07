import fs from "fs/promises";
import path from "path";

const UPLOAD_DIR = "uploads";

export async function deleteUpload(filename) {
  if (!filename) return;
  const safeName = path.basename(filename);
  const target = path.join(UPLOAD_DIR, safeName);
  try {
    await fs.unlink(target);
  } catch (err) {
    if (err.code !== "ENOENT") {
      console.warn(`No se pudo eliminar ${target}:`, err.message);
    }
  }
}
