import { Router } from "express";
import { upload } from "../middlewares/upload.js";
import { validateActor } from "../middlewares/validation.js";
import * as actorController from "../controllers/actor.controller.js";

const router = Router();

router.get("/", actorController.list);
router.get("/:id", actorController.getOne);
router.post("/", upload.single("foto"), validateActor, actorController.create);
router.put("/:id", upload.single("foto"), validateActor, actorController.update);
router.delete("/:id", actorController.remove);

export default router;
