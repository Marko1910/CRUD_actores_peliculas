import * as peliculaService from "../services/pelicula.service.js";

export async function list(_req, res, next) {
  try {
    const peliculas = await peliculaService.findAll();
    res.json(peliculas);
  } catch (err) { next(err); }
}

export async function getOne(req, res, next) {
  try {
    const pelicula = await peliculaService.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ error: "Pelicula no encontrada" });
    res.json(pelicula);
  } catch (err) { next(err); }
}

export async function create(req, res, next) {
  try {
    const pelicula = await peliculaService.create(req.body);
    res.status(201).json(pelicula);
  } catch (err) { next(err); }
}

export async function update(req, res, next) {
  try {
    const existing = await peliculaService.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Pelicula no encontrada" });

    const pelicula = await peliculaService.update(req.params.id, req.body);
    res.json(pelicula);
  } catch (err) { next(err); }
}

export async function remove(req, res, next) {
  try {
    const ok = await peliculaService.remove(req.params.id);
    if (!ok) return res.status(404).json({ error: "Pelicula no encontrada" });
    res.json({ message: "Pelicula eliminada" });
  } catch (err) { next(err); }
}
