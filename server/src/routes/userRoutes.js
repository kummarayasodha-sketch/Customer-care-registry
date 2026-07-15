import { Router } from "express";
import { listUsers, updateUser } from "../controllers/userController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", listUsers);
router.patch("/:id", authorize("admin", "manager"), updateUser);
export default router;
