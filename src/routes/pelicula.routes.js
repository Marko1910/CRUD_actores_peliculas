import { Router } from "express";
import { validatePelicula } from "../middlewares/validation.js";
import * as peliculaController from "../controllers/pelicula.controller.js";

const router = Router();

router.get("/", peliculaController.list);
router.get("/:id", peliculaController.getOne);
router.post("/", validatePelicula, peliculaController.create);
router.put("/:id", validatePelicula, peliculaController.update);
router.delete("/:id", peliculaController.remove);

export default router;
