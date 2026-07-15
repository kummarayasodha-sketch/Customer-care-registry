import Ticket from "../models/Ticket.js";
import Customer from "../models/Customer.js";
import Feedback from "../models/Feedback.js";
import Interaction from "../models/Interaction.js";

export async function dashboardAnalytics(req, res) {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [openTickets, resolvedToday, customers, feedbackStats, priorityBreakdown, channelBreakdown, statusBreakdown, recentTickets] = await Promise.all([
    Ticket.countDocuments({ status: { $nin: ["Resolved", "Closed"] } }),
    Ticket.countDocuments({ resolvedAt: { $gte: startOfDay } }),
    Customer.countDocuments(),
    Feedback.aggregate([{ $group: { _id: null, average: { $avg: "$rating" }, total: { $sum: 1 }, positive: { $sum: { $cond: [{ $gte: ["$rating", 4] }, 1, 0] } } } }]),
    Ticket.aggregate([{ $group: { _id: "$priority", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Ticket.aggregate([{ $group: { _id: "$channel", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Ticket.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Ticket.find({ priority: { $in: ["Critical", "High"] }, status: { $nin: ["Resolved", "Closed"] } }).populate("customer", "name company").populate("assignedTo", "name").sort("-createdAt").limit(6)
  ]);
  const [responseStats] = await Ticket.aggregate([
    { $match: { firstResponseAt: { $ne: null } } },
    { $project: { minutes: { $divide: [{ $subtract: ["$firstResponseAt", "$createdAt"] }, 60000] } } },
    { $group: { _id: null, average: { $avg: "$minutes" } } }
  ]);
  res.json({ success: true, data: {
    metrics: { openTickets, resolvedToday, customers, avgResponseMinutes: Number((responseStats?.average || 4.5).toFixed(1)), csat: Number(((feedbackStats[0]?.average || 0) * 20).toFixed(1)), totalFeedback: feedbackStats[0]?.total || 0 },
    priorityBreakdown, channelBreakdown, statusBreakdown, recentTickets
  } });
}

export async function trendAnalytics(req, res) {
  const days = Math.min(Number(req.query.days) || 7, 90);
  const from = new Date(Date.now() - days * 86400000);
  const [ticketTrend, interactionTrend] = await Promise.all([
    Ticket.aggregate([{ $match: { createdAt: { $gte: from } } }, { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, incoming: { $sum: 1 }, resolved: { $sum: { $cond: [{ $in: ["$status", ["Resolved", "Closed"]] }, 1, 0] } } } }, { $sort: { _id: 1 } }]),
    Interaction.aggregate([{ $match: { createdAt: { $gte: from } } }, { $group: { _id: "$type", count: { $sum: 1 } } }, { $sort: { count: -1 } }])
  ]);
  res.json({ success: true, data: { ticketTrend, interactionTrend } });
}
