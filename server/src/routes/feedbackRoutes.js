import { Router } from "express";
import { createFeedback, listFeedback } from "../controllers/feedbackController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listFeedback).post(createFeedback);
export default router;
