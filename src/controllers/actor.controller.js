import * as actorService from "../services/actor.service.js";
import { deleteUpload } from "../utils/fileHelper.js";

export async function list(_req, res, next) {
  try {
    const actores = await actorService.findAll();
    res.json(actores);
  } catch (err) { next(err); }
}

export async function getOne(req, res, next) {
  try {
    const actor = await actorService.findById(req.params.id);
    if (!actor) return res.status(404).json({ error: "Actor no encontrado" });
    res.json(actor);
  } catch (err) { next(err); }
}

export async function create(req, res, next) {
  try {
    const { nombre, nacionalidad } = req.body;
    const foto = req.file ? req.file.filename : null;
    const actor = await actorService.create({ nombre, nacionalidad, foto });
    res.status(201).json(actor);
  } catch (err) {
    if (req.file) await deleteUpload(req.file.filename);
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const existing = await actorService.findById(req.params.id);
    if (!existing) {
      if (req.file) await deleteUpload(req.file.filename);
      return res.status(404).json({ error: "Actor no encontrado" });
    }

    const { nombre, nacionalidad } = req.body;
    const payload = { nombre, nacionalidad };

    if (req.file) {
      payload.foto = req.file.filename;
    }

    const actor = await actorService.update(req.params.id, payload);

    if (req.file && existing.foto) {
      await deleteUpload(existing.foto);
    }

    res.json(actor);
  } catch (err) {
    if (req.file) await deleteUpload(req.file.filename);
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const existing = await actorService.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Actor no encontrado" });

    await actorService.remove(req.params.id);

    if (existing.foto) await deleteUpload(existing.foto);

    res.json({ message: "Actor eliminado" });
  } catch (err) { next(err); }
}
