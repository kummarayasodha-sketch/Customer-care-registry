import { Router } from "express";
import { createArticle, deleteArticle, listArticles, updateArticle } from "../controllers/knowledgeController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listArticles).post(createArticle);
router.route("/:id").patch(updateArticle).delete(authorize("admin", "manager"), deleteArticle);
export default router;
