import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  reference: { type: String, required: true, unique: true, index: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true, index: true },
  subject: { type: String, required: true, trim: true },
  description: { type: String, trim: true, default: "" },
  status: { type: String, enum: ["Open", "In Progress", "Pending", "Resolved", "Closed"], default: "Open", index: true },
  priority: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Medium", index: true },
  channel: { type: String, enum: ["Email", "Chat", "Phone", "Portal"], default: "Email" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  firstResponseAt: Date,
  resolvedAt: Date,
  dueAt: Date,
  tags: [{ type: String, trim: true }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

ticketSchema.index({ subject: "text", description: "text" });
export default mongoose.model("Ticket", ticketSchema);
