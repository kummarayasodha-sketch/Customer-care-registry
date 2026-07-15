import Interaction from "../models/Interaction.js";
import Customer from "../models/Customer.js";
import { buildQuery, sendCreated, sendOk } from "../utils/api.js";

export async function listInteractions(req, res) {
  const filter = {};
  if (req.query.customer) filter.customer = req.query.customer;
  if (req.query.ticket) filter.ticket = req.query.ticket;
  if (req.query.type) filter.type = req.query.type;
  const query = Interaction.find(filter).populate("customer", "name company").populate("ticket", "reference subject").populate("agent", "name role");
  const interactions = await buildQuery(query, req.query);
  sendOk(res, interactions);
}

export async function createInteraction(req, res) {
  const interaction = await Interaction.create({ ...req.body, agent: req.user._id });
  await Customer.findByIdAndUpdate(req.body.customer, { lastContact: new Date() });
  await interaction.populate(["customer", "ticket", { path: "agent", select: "name role" }]);
  sendCreated(res, interaction, "Interaction recorded");
}

export async function updateInteraction(req, res) {
  const interaction = await Interaction.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!interaction) return res.status(404).json({ success: false, message: "Interaction not found" });
  sendOk(res, interaction, "Interaction updated");
}
