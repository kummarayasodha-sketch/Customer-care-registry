import { Router } from "express";
import { dashboardAnalytics, trendAnalytics } from "../controllers/analyticsController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/dashboard", dashboardAnalytics);
router.get("/trends", trendAnalytics);
export default router;
