import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true, index: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: "" },
  tier: { type: String, enum: ["Standard", "Premium", "Enterprise"], default: "Standard" },
  status: { type: String, enum: ["Active", "At Risk", "Inactive"], default: "Active" },
  csat: { type: Number, min: 0, max: 100, default: 0 },
  tags: [{ type: String, trim: true }],
  lastContact: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

customerSchema.index({ name: "text", company: "text", email: "text" });
export default mongoose.model("Customer", customerSchema);
