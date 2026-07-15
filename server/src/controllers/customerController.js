import Customer from "../models/Customer.js";
import Ticket from "../models/Ticket.js";
import Interaction from "../models/Interaction.js";
import { buildQuery, sendCreated, sendOk } from "../utils/api.js";

export async function listCustomers(req, res) {
  const filter = req.query.search ? { $text: { $search: req.query.search } } : {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.tier) filter.tier = req.query.tier;
  const [customers, total] = await Promise.all([buildQuery(Customer.find(filter), req.query), Customer.countDocuments(filter)]);
  sendOk(res, { customers, total });
}

export async function createCustomer(req, res) {
  const customer = await Customer.create({ ...req.body, createdBy: req.user._id });
  sendCreated(res, customer, "Customer added to the registry");
}

export async function customerDetails(req, res) {
  const [customer, tickets, interactions] = await Promise.all([
    Customer.findById(req.params.id),
    Ticket.find({ customer: req.params.id }).populate("assignedTo", "name role").sort("-createdAt"),
    Interaction.find({ customer: req.params.id }).populate("agent", "name").populate("ticket", "reference subject").sort("-createdAt")
  ]);
  if (!customer) return res.status(404).json({ success: false, message: "Customer not found" });
  sendOk(res, { customer, tickets, interactions });
}

export async function updateCustomer(req, res) {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!customer) return res.status(404).json({ success: false, message: "Customer not found" });
  sendOk(res, customer, "Customer updated");
}

export async function deleteCustomer(req, res) {
  const activeTickets = await Ticket.countDocuments({ customer: req.params.id, status: { $nin: ["Resolved", "Closed"] } });
  if (activeTickets) return res.status(409).json({ success: false, message: "Resolve active tickets before deleting this customer" });
  const customer = await Customer.findByIdAndDelete(req.params.id);
  if (!customer) return res.status(404).json({ success: false, message: "Customer not found" });
  sendOk(res, null, "Customer removed");
}
