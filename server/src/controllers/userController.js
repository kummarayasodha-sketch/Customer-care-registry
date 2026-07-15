import User from "../models/User.js";
import Ticket from "../models/Ticket.js";
import { sendOk } from "../utils/api.js";

export async function listUsers(req, res) {
  const users = await User.find().sort("name");
  const workloads = await Ticket.aggregate([{ $match: { status: { $nin: ["Resolved", "Closed"] }, assignedTo: { $ne: null } } }, { $group: { _id: "$assignedTo", activeTickets: { $sum: 1 } } }]);
  const workloadMap = Object.fromEntries(workloads.map((item) => [String(item._id), item.activeTickets]));
  sendOk(res, users.map((user) => ({ ...user.toObject(), activeTickets: workloadMap[String(user._id)] || 0 })));
}

export async function updateUser(req, res) {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!user) return res.status(404).json({ success: false, message: "Team member not found" });
  sendOk(res, user, "Team member updated");
}
