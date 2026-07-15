import KnowledgeArticle from "../models/KnowledgeArticle.js";
import { buildQuery, sendCreated, sendOk } from "../utils/api.js";

export async function listArticles(req, res) {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.$text = { $search: req.query.search };
  const articles = await buildQuery(KnowledgeArticle.find(filter).populate("author", "name role"), req.query);
  sendOk(res, articles);
}

export async function createArticle(req, res) {
  const article = await KnowledgeArticle.create({ ...req.body, author: req.user._id });
  sendCreated(res, article, "Knowledge article created");
}

export async function updateArticle(req, res) {
  const article = await KnowledgeArticle.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!article) return res.status(404).json({ success: false, message: "Article not found" });
  sendOk(res, article, "Article updated");
}

export async function deleteArticle(req, res) {
  const article = await KnowledgeArticle.findByIdAndDelete(req.params.id);
  if (!article) return res.status(404).json({ success: false, message: "Article not found" });
  sendOk(res, null, "Article deleted");
}
