import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true, index: true },
  ticket: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", default: null },
  rating: { type: Number, required: true, min: 1, max: 5 },
  sentiment: { type: String, enum: ["Positive", "Neutral", "Negative"] },
  comment: { type: String, trim: true, default: "" },
  source: { type: String, enum: ["Survey", "Email", "Call", "Portal"], default: "Survey" }
}, { timestamps: true });

feedbackSchema.pre("validate", function assignSentiment(next) {
  this.sentiment = this.rating >= 4 ? "Positive" : this.rating === 3 ? "Neutral" : "Negative";
  next();
});

export default mongoose.model("Feedback", feedbackSchema);
