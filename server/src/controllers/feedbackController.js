import Feedback from "../models/Feedback.js";
import Customer from "../models/Customer.js";
import { buildQuery, sendCreated, sendOk } from "../utils/api.js";

export async function listFeedback(req, res) {
  const filter = req.query.sentiment ? { sentiment: req.query.sentiment } : {};
  const query = Feedback.find(filter).populate("customer", "name company").populate("ticket", "reference subject");
  const feedback = await buildQuery(query, req.query);
  sendOk(res, feedback);
}

export async function createFeedback(req, res) {
  const feedback = await Feedback.create(req.body);
  const values = await Feedback.find({ customer: req.body.customer }).select("rating");
  const csat = Math.round(values.reduce((sum, item) => sum + item.rating, 0) / values.length * 20);
  await Customer.findByIdAndUpdate(req.body.customer, { csat });
  await feedback.populate(["customer", "ticket"]);
  sendCreated(res, feedback, "Feedback recorded");
}
