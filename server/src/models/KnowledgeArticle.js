import mongoose from "mongoose";

const knowledgeArticleSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true, index: true },
  excerpt: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  status: { type: String, enum: ["Draft", "Review", "Published"], default: "Draft" },
  views: { type: Number, default: 0 },
  helpfulCount: { type: Number, default: 0 },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

knowledgeArticleSchema.index({ title: "text", excerpt: "text", content: "text" });
export default mongoose.model("KnowledgeArticle", knowledgeArticleSchema);
