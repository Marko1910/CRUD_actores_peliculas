import multer from "multer";

export function notFound(_req, res) {
  res.status(404).json({ error: "Recurso no encontrado" });
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Error subiendo archivo: ${err.message}` });
  }
  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";
  if (status >= 500) {
    console.error(err);
  }
  res.status(status).json({ error: message });
}
