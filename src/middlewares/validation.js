function badRequest(res, message) {
  return res.status(400).json({ error: message });
}

export function validateActor(req, res, next) {
  const { nombre } = req.body;

  if (!nombre || typeof nombre !== "string" || nombre.trim().length === 0) {
    return badRequest(res, "El campo 'nombre' es requerido");
  }
  if (nombre.length > 100) {
    return badRequest(res, "'nombre' no puede exceder 100 caracteres");
  }
  next();
}

export function validatePelicula(req, res, next) {
  const { titulo, anio, id_actor } = req.body;

  if (!titulo || typeof titulo !== "string" || titulo.trim().length === 0) {
    return badRequest(res, "El campo 'titulo' es requerido");
  }
  if (titulo.length > 150) {
    return badRequest(res, "'titulo' no puede exceder 150 caracteres");
  }
  if (anio !== undefined && anio !== null && anio !== "" && Number.isNaN(Number(anio))) {
    return badRequest(res, "'anio' debe ser numerico");
  }
  if (id_actor !== undefined && id_actor !== null && id_actor !== "" && Number.isNaN(Number(id_actor))) {
    return badRequest(res, "'id_actor' debe ser numerico");
  }
  next();
}
