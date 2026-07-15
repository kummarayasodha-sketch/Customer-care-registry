import { Router } from "express";
import { createInteraction, listInteractions, updateInteraction } from "../controllers/interactionController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listInteractions).post(createInteraction);
router.patch("/:id", updateInteraction);
export default router;
