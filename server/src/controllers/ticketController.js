import Ticket from "../models/Ticket.js";
import Customer from "../models/Customer.js";
import { buildQuery, sendCreated, sendOk } from "../utils/api.js";

function nextReference() {
  return `CCR-${Date.now().toString().slice(-7)}`;
}

export async function listTickets(req, res) {
  const filter = {};
  ["status", "priority", "channel"].forEach((key) => { if (req.query[key]) filter[key] = req.query[key]; });
  if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
  if (req.query.search) filter.$text = { $search: req.query.search };
  const query = Ticket.find(filter).populate("customer", "name company email tier status").populate("assignedTo", "name email role status specialty");
  const [tickets, total] = await Promise.all([buildQuery(query, req.query), Ticket.countDocuments(filter)]);
  sendOk(res, { tickets, total });
}

export async function createTicket(req, res) {
  const customer = await Customer.findById(req.body.customer);
  if (!customer) return res.status(400).json({ success: false, message: "Select a valid customer" });
  const ticket = await Ticket.create({ ...req.body, reference: nextReference(), createdBy: req.user._id });
  await ticket.populate(["customer", { path: "assignedTo", select: "name role status" }]);
  sendCreated(res, ticket, "Ticket created and added to the queue");
}

export async function ticketDetails(req, res) {
  const ticket = await Ticket.findById(req.params.id).populate("customer").populate("assignedTo", "name email role status specialty");
  if (!ticket) return res.status(404).json({ success: false, message: "Ticket not found" });
  sendOk(res, ticket);
}

export async function updateTicket(req, res) {
  const update = { ...req.body };
  if (["Resolved", "Closed"].includes(update.status)) update.resolvedAt = new Date();
  if (update.status && !["Resolved", "Closed"].includes(update.status)) update.resolvedAt = null;
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).populate("customer", "name company email").populate("assignedTo", "name role status");
  if (!ticket) return res.status(404).json({ success: false, message: "Ticket not found" });
  sendOk(res, ticket, "Ticket updated");
}

export async function deleteTicket(req, res) {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) return res.status(404).json({ success: false, message: "Ticket not found" });
  sendOk(res, null, "Ticket deleted");
}
