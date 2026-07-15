import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import User from "./models/User.js";
import Customer from "./models/Customer.js";
import Ticket from "./models/Ticket.js";
import Interaction from "./models/Interaction.js";
import Feedback from "./models/Feedback.js";
import KnowledgeArticle from "./models/KnowledgeArticle.js";

const daysAgo = (days, hours = 0) => new Date(Date.now() - (days * 24 + hours) * 60 * 60 * 1000);

async function seed() {
  await connectDatabase();
  await Promise.all([
    Interaction.deleteMany({}), Feedback.deleteMany({}), Ticket.deleteMany({}),
    Customer.deleteMany({}), KnowledgeArticle.deleteMany({}), User.deleteMany({})
  ]);

  const users = await User.create([
    { name: "Aarav Sharma", email: "admin@caredesk.com", password: "Admin@123", role: "admin", status: "online", specialty: "Platform Administration" },
    { name: "Meera Nair", email: "manager@caredesk.com", password: "Manager@123", role: "manager", status: "online", specialty: "Escalation Management" },
    { name: "Rohan Gupta", email: "rohan@caredesk.com", password: "Agent@123", role: "agent", status: "busy", specialty: "Billing & Accounts" },
    { name: "Isha Verma", email: "isha@caredesk.com", password: "Agent@123", role: "agent", status: "online", specialty: "Technical Support" },
    { name: "Kabir Singh", email: "kabir@caredesk.com", password: "Agent@123", role: "agent", status: "away", specialty: "Onboarding" }
  ]);
  const [admin, manager, rohan, isha, kabir] = users;

  const customers = await Customer.create([
    { name: "Priya Malhotra", company: "Northstar Labs", email: "priya@northstarlabs.in", phone: "+91 98765 41001", tier: "Enterprise", status: "Active", csat: 94, tags: ["SaaS", "VIP"], lastContact: daysAgo(0, 2), createdBy: admin._id },
    { name: "Arjun Rao", company: "Meridian Retail", email: "arjun@meridianretail.in", phone: "+91 98765 41002", tier: "Premium", status: "At Risk", csat: 68, tags: ["Retail", "Escalation"], lastContact: daysAgo(1), createdBy: manager._id },
    { name: "Sneha Iyer", company: "Vertex Finance", email: "sneha@vertexfinance.in", phone: "+91 98765 41003", tier: "Enterprise", status: "Active", csat: 89, tags: ["Fintech"], lastContact: daysAgo(2), createdBy: admin._id },
    { name: "Vikram Das", company: "Bluepeak Logistics", email: "vikram@bluepeaklogistics.in", phone: "+91 98765 41004", tier: "Standard", status: "Active", csat: 82, tags: ["Logistics"], lastContact: daysAgo(3), createdBy: rohan._id },
    { name: "Ananya Bose", company: "BrightPath Education", email: "ananya@brightpath.edu", phone: "+91 98765 41005", tier: "Premium", status: "Active", csat: 91, tags: ["Education"], lastContact: daysAgo(1, 4), createdBy: kabir._id },
    { name: "Dev Patel", company: "Oakline Health", email: "dev@oaklinehealth.in", phone: "+91 98765 41006", tier: "Enterprise", status: "At Risk", csat: 61, tags: ["Healthcare", "Priority"], lastContact: daysAgo(0, 5), createdBy: isha._id }
  ]);

  const ticketData = [
    ["CCR-1048", 0, "SSO login fails after certificate update", "Critical", "In Progress", "Portal", isha, 0, ["authentication", "enterprise"]],
    ["CCR-1047", 1, "Incorrect tax amount on April invoice", "High", "Open", "Email", rohan, 1, ["billing", "tax"]],
    ["CCR-1046", 2, "API rate-limit headers are inconsistent", "Medium", "Pending", "Chat", isha, 2, ["api", "documentation"]],
    ["CCR-1045", 3, "Shipment dashboard export is blank", "High", "Resolved", "Phone", rohan, 4, ["reporting"]],
    ["CCR-1044", 4, "Add instructors during onboarding", "Low", "Closed", "Chat", kabir, 6, ["onboarding"]],
    ["CCR-1043", 5, "Intermittent timeout in patient portal", "Critical", "Open", "Phone", isha, 0, ["performance", "escalation"]],
    ["CCR-1042", 0, "Request for quarterly usage report", "Low", "Resolved", "Email", kabir, 8, ["reporting"]],
    ["CCR-1041", 1, "Password reset email delayed", "Medium", "Closed", "Portal", kabir, 10, ["email", "authentication"]]
  ];
  const tickets = [];
  for (const [reference, customerIndex, subject, priority, status, channel, assignee, age, tags] of ticketData) {
    const createdAt = daysAgo(age, 2);
    const resolved = ["Resolved", "Closed"].includes(status);
    tickets.push(await Ticket.create({ reference, customer: customers[customerIndex]._id, subject,
      description: `${subject}. Customer requested a clear update and resolution timeline.`, priority, status, channel,
      assignedTo: assignee._id, firstResponseAt: new Date(createdAt.getTime() + 38 * 60 * 1000),
      resolvedAt: resolved ? new Date(createdAt.getTime() + 9 * 60 * 60 * 1000) : undefined,
      dueAt: new Date(createdAt.getTime() + 24 * 60 * 60 * 1000), tags, createdBy: manager._id, createdAt, updatedAt: resolved ? daysAgo(Math.max(0, age - 1)) : new Date() }));
  }

  await Interaction.create([
    { customer: customers[0]._id, ticket: tickets[0]._id, agent: isha._id, type: "Call", direction: "Outbound", summary: "Validated the new SAML certificate and collected browser logs.", nextAction: "Share patched metadata configuration", nextActionAt: new Date(Date.now() + 2 * 60 * 60 * 1000), createdAt: daysAgo(0, 1) },
    { customer: customers[1]._id, ticket: tickets[1]._id, agent: rohan._id, type: "Email", direction: "Outbound", summary: "Acknowledged invoice discrepancy and requested GST registration details.", nextAction: "Recalculate invoice", nextActionAt: new Date(Date.now() + 5 * 60 * 60 * 1000), createdAt: daysAgo(0, 3) },
    { customer: customers[5]._id, ticket: tickets[5]._id, agent: isha._id, type: "Internal Note", direction: "Internal", summary: "Escalated timeout traces to platform engineering with severity P1.", nextAction: "Review engineering incident update", nextActionAt: new Date(Date.now() + 60 * 60 * 1000), createdAt: daysAgo(0, 2) },
    { customer: customers[2]._id, ticket: tickets[2]._id, agent: isha._id, type: "Chat", direction: "Inbound", summary: "Customer confirmed mismatch appears only on bulk endpoints.", nextAction: "Update API article", createdAt: daysAgo(1) },
    { customer: customers[3]._id, ticket: tickets[3]._id, agent: rohan._id, type: "Call", direction: "Outbound", summary: "Confirmed CSV export works after clearing the saved view filter.", createdAt: daysAgo(3) },
    { customer: customers[4]._id, ticket: tickets[4]._id, agent: kabir._id, type: "Chat", direction: "Inbound", summary: "Guided administrator through bulk instructor invite workflow.", createdAt: daysAgo(5) }
  ]);

  await Feedback.create([
    { customer: customers[3]._id, ticket: tickets[3]._id, rating: 5, comment: "Quick explanation and a practical fix.", source: "Survey", createdAt: daysAgo(2) },
    { customer: customers[4]._id, ticket: tickets[4]._id, rating: 5, comment: "The onboarding steps were very clear.", source: "Portal", createdAt: daysAgo(4) },
    { customer: customers[0]._id, ticket: tickets[6]._id, rating: 4, comment: "Useful report, delivered on time.", source: "Email", createdAt: daysAgo(6) },
    { customer: customers[1]._id, ticket: tickets[7]._id, rating: 3, comment: "Resolved, but the reset email took longer than expected.", source: "Survey", createdAt: daysAgo(8) },
    { customer: customers[5]._id, ticket: tickets[5]._id, rating: 2, comment: "The portal is still unreliable during peak hours.", source: "Call", createdAt: daysAgo(0) }
  ]);

  await KnowledgeArticle.create([
    { title: "Configure SAML single sign-on", category: "Authentication", excerpt: "A checklist for certificate rotation, metadata and identity-provider settings.", content: "Verify the ACS URL, entity ID and certificate dates. Upload metadata, test with a pilot account and keep password access enabled until validation completes.", status: "Published", views: 482, helpfulCount: 117, author: isha._id },
    { title: "Understand invoice taxes and credits", category: "Billing", excerpt: "How taxes, prorated charges and account credits appear on invoices.", content: "Confirm the billing address and tax registration first. Compare line items against the subscription period, applied credits and regional tax rules.", status: "Published", views: 351, helpfulCount: 88, author: rohan._id },
    { title: "Troubleshoot CSV exports", category: "Reporting", excerpt: "Fix blank or incomplete exports caused by filters, permissions or date ranges.", content: "Reset saved filters, verify the selected date range and confirm the user has export permission. Retry with a smaller range before escalating.", status: "Published", views: 266, helpfulCount: 72, author: rohan._id },
    { title: "API request limits", category: "Developer API", excerpt: "Rate-limit behavior, response headers and recommended retry strategy.", content: "Read the limit and reset headers on every response. Use exponential backoff with jitter for 429 responses and avoid synchronized retries.", status: "Review", views: 94, helpfulCount: 19, author: isha._id },
    { title: "Customer escalation playbook", category: "Operations", excerpt: "Internal workflow for risk assessment, ownership and executive updates.", content: "Record impact, urgency and affected users. Assign a single owner, establish an update cadence and capture the resolution plus preventive action.", status: "Draft", views: 23, helpfulCount: 4, author: manager._id }
  ]);

  console.log("Seed complete: 5 users, 6 customers, 8 tickets, 6 interactions, 5 feedback entries, 5 articles.");
  console.log("Admin login: admin@caredesk.com / Admin@123");
}

seed().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => mongoose.disconnect());
