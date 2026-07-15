import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true, index: true },
  ticket: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", default: null },
  agent: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["Call", "Email", "Chat", "Portal", "Internal Note"], default: "Internal Note" },
  direction: { type: String, enum: ["Inbound", "Outbound", "Internal"], default: "Internal" },
  summary: { type: String, required: true, trim: true },
  nextAction: { type: String, trim: true, default: "" },
  nextActionAt: Date
}, { timestamps: true });

export default mongoose.model("Interaction", interactionSchema);
