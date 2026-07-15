import { Router } from "express";
import { createAgent, login, me } from "../controllers/authController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.post("/login", login);
router.get("/me", protect, me);
router.post("/users", protect, authorize("admin"), createAgent);
export default router;
