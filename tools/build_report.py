from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "Customer_Care_Registry_Project_Report.docx"
NAVY = RGBColor(15, 27, 46)
BLUE = RGBColor(59, 130, 246)
MUTED = RGBColor(84, 98, 116)
LIGHT = "EAF1FB"

def font(run, size=11, bold=False, color=NAVY):
    run.font.name = "Calibri"
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), "Calibri")
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), "Calibri")
    run.font.size = Pt(size); run.bold = bold; run.font.color.rgb = color

def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr(); shd = OxmlElement("w:shd"); shd.set(qn("w:fill"), fill); tc_pr.append(shd)

def set_cell_margins(cell, top=90, start=120, bottom=90, end=120):
    tc = cell._tc; tcPr = tc.get_or_add_tcPr(); tcMar = tcPr.first_child_found_in("w:tcMar")
    if tcMar is None: tcMar = OxmlElement("w:tcMar"); tcPr.append(tcMar)
    for m, v in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tcMar.find(qn(f"w:{m}"))
        if node is None: node = OxmlElement(f"w:{m}"); tcMar.append(node)
        node.set(qn("w:w"), str(v)); node.set(qn("w:type"), "dxa")

def add_heading(doc, text, level=1):
    p = doc.add_paragraph(style=f"Heading {level}"); p.add_run(text); return p

def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet"); p.add_run(item)

def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers)); table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    for i, h in enumerate(headers):
        c = table.rows[0].cells[i]; shade(c, "13233B"); c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        r = c.paragraphs[0].add_run(h); font(r, 9.5, True, RGBColor(255,255,255)); set_cell_margins(c)
        if widths: c.width = Inches(widths[i])
    for row in rows:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER; set_cell_margins(cells[i])
            r = cells[i].paragraphs[0].add_run(str(value)); font(r, 9.2, False)
            if widths: cells[i].width = Inches(widths[i])
    doc.add_paragraph().paragraph_format.space_after = Pt(0)
    return table

def add_flow(doc, labels):
    t = doc.add_table(rows=1, cols=len(labels)); t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
    for i, label in enumerate(labels):
        c = t.cell(0, i); shade(c, "EAF1FB" if i % 2 == 0 else "D7E7FF"); set_cell_margins(c, 150, 90, 150, 90)
        p = c.paragraphs[0]; p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(label + ("  →" if i < len(labels)-1 else "")); font(r, 9.5, True, BLUE)
    doc.add_paragraph().paragraph_format.space_after = Pt(0)

doc = Document()
sec = doc.sections[0]; sec.top_margin = sec.bottom_margin = Inches(0.75); sec.left_margin = sec.right_margin = Inches(0.85)
sec.header_distance = Inches(0.35); sec.footer_distance = Inches(0.35)
styles = doc.styles
normal = styles["Normal"]; normal.font.name = "Calibri"; normal.font.size = Pt(10.5); normal.font.color.rgb = NAVY
normal.paragraph_format.space_after = Pt(6); normal.paragraph_format.line_spacing = 1.12
for name, size, before, after in (("Heading 1", 16, 15, 7), ("Heading 2", 13, 11, 5), ("Heading 3", 11.5, 8, 4)):
    s = styles[name]; s.font.name = "Calibri"; s.font.size = Pt(size); s.font.bold = True; s.font.color.rgb = BLUE
    s.paragraph_format.space_before = Pt(before); s.paragraph_format.space_after = Pt(after); s.paragraph_format.keep_with_next = True

header = sec.header.paragraphs[0]; header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
font(header.add_run("CUSTOMER CARE REGISTRY  |  INTERNSHIP PROJECT"), 8.5, True, MUTED)
footer = sec.footer.paragraphs[0]; footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(footer.add_run("MERN Full-Stack Application  •  Academic Demonstration"), 8, False, MUTED)

for _ in range(5): doc.add_paragraph()
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(p.add_run("CUSTOMER CARE\nREGISTRY"), 30, True, NAVY)
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(p.add_run("Full-Stack MERN Internship Project Report"), 16, False, BLUE)
doc.add_paragraph()
add_table(doc, ["Project", "Technology", "Submission"], [["Customer service operations registry", "MongoDB • Express • React • Node.js", "Internship evaluation and viva"]], [2.2, 2.2, 2.2])
doc.add_paragraph()
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
font(p.add_run("A centralized workflow for customers, tickets, interactions, feedback, knowledge, teams, and service analytics."), 11, False, MUTED)
doc.add_page_break()

add_heading(doc, "Executive summary", 1)
doc.add_paragraph("Customer service teams often lose context when customer details, ticket updates, internal notes, and feedback are stored in disconnected tools. The Customer Care Registry centralizes this information and makes ownership, history, service risk, and performance visible in one application.")
doc.add_paragraph("The project implements a responsive React dashboard, Express REST API, MongoDB database, JWT authentication, and role-based access for Admin, Manager, and Agent users. It demonstrates both software-engineering fundamentals and a realistic business workflow suitable for internship assessment.")
add_heading(doc, "Problem statement", 1)
doc.add_paragraph("Spreadsheets and fragmented communication channels lead to duplicate work, inconsistent replies, missed follow-ups, weak escalation control, and limited reporting. The required solution must preserve a complete service record while helping managers identify delays and recurring customer pain points.")
add_heading(doc, "Objectives", 1)
add_bullets(doc, ["Maintain one reliable customer profile and interaction history.", "Register, prioritize, assign, update, and resolve support tickets.", "Capture calls, email, chat, portal messages, and internal notes.", "Measure satisfaction and classify feedback sentiment.", "Reuse approved solutions through a knowledge base.", "Provide workload, SLA, resolution, channel, and CSAT insights.", "Protect data through authentication, roles, validation, and secure defaults."])
add_heading(doc, "Project scope", 1)
doc.add_paragraph("The system covers internal customer-care operations for a small or medium support team. It does not send real emails or messages, process payments, or generate AI replies. Those capabilities are identified as future work.")

add_heading(doc, "System architecture", 1)
add_flow(doc, ["Support user", "React SPA", "Express API", "Mongoose", "MongoDB"])
doc.add_paragraph("Axios sends authenticated JSON requests from the single-page client. Express routes call controllers after JWT and role middleware complete. Mongoose validates documents and performs MongoDB queries and aggregations.")
add_heading(doc, "Technology stack", 2)
add_table(doc, ["Layer", "Technology", "Reason"], [
    ["Frontend", "React, Vite, Axios, Recharts", "Component UI, fast builds, APIs, data visualization"],
    ["Backend", "Node.js, Express", "Non-blocking JavaScript REST services"],
    ["Database", "MongoDB, Mongoose", "Flexible documents, validation, aggregation"],
    ["Security", "JWT, bcrypt, Helmet", "Stateless login, password hashing, secure headers"]], [1.1, 2.3, 3.2])

add_heading(doc, "Functional modules", 1)
modules = [
    ("Authentication and roles", "Email/password login returns a signed JWT. Admin manages users and all records; Manager supervises operations and reports; Agent handles service work."),
    ("Dashboard", "Summarizes open and overdue work, resolution rate, first response, CSAT, channel mix, priorities, and recent activity."),
    ("Customer registry", "Stores contacts, organization, service tier, risk status, CSAT, tags, and last-contact date with full-text search."),
    ("Ticket management", "Tracks reference, issue, status, priority, channel, owner, SLA due date, response time, resolution time, and tags."),
    ("Interaction timeline", "Logs inbound, outbound, and internal calls, email, chat, portal messages, notes, next action, and follow-up time."),
    ("Feedback", "Stores rating, comment, source, customer, ticket, and automatic Positive/Neutral/Negative sentiment."),
    ("Knowledge base", "Manages articles through Draft, Review, and Published states with author, views, and helpful votes."),
    ("Analytics and team", "Uses aggregation to expose distributions, service KPIs, agent availability, specialty, and active workload.")]
for title, body in modules: add_heading(doc, title, 2); doc.add_paragraph(body)

add_heading(doc, "Data model", 1)
add_table(doc, ["Entity", "Core fields"], [
    ["User", "name, email, password, role, status, specialty, active"],
    ["Customer", "name, company, email, phone, tier, risk, CSAT, tags"],
    ["Ticket", "reference, customer, subject, status, priority, channel, owner, due date"],
    ["Interaction", "customer, ticket, agent, type, direction, summary, next action"],
    ["Feedback", "customer, ticket, rating, sentiment, comment, source"],
    ["Knowledge article", "title, category, content, status, views, helpful count, author"]], [1.45, 5.15])
add_heading(doc, "Entity relationships", 2)
doc.add_paragraph("A Customer raises many Tickets, receives many Interactions, and submits Feedback. A User is assigned Tickets, records Interactions, and authors Knowledge Articles. A Ticket may contain many Interactions and may receive Feedback.")
add_heading(doc, "Ticket workflow", 2)
add_flow(doc, ["Open", "In Progress", "Pending", "Resolved", "Closed"])

add_heading(doc, "REST API design", 1)
doc.add_paragraph("Endpoints use the /api prefix and protected routes require an Authorization bearer token. Responses use a consistent success/message/data envelope. The detailed catalog is supplied in API_DOCUMENTATION.md.")
add_table(doc, ["Resource", "Representative endpoints", "Purpose"], [
    ["Auth", "POST /auth/login; GET /auth/me", "Identity and session"],
    ["Customers", "GET/POST /customers; PATCH /customers/:id", "Customer registry"],
    ["Tickets", "GET/POST /tickets; PATCH /tickets/:id", "Ticket lifecycle"],
    ["Service records", "/interactions; /feedback; /knowledge", "History, satisfaction, solutions"],
    ["Insights", "/analytics/overview; /users", "KPIs and workload"]], [1.2, 2.8, 2.6])

add_heading(doc, "Security design", 1)
add_bullets(doc, ["bcrypt hashes passwords before persistence.", "JWT tokens have a configurable expiry and are verified on protected routes.", "Role middleware rejects unauthorized operations.", "Helmet, rate limiting, and restricted CORS reduce common web risks.", "Mongoose required fields, enums, indexes, and validation protect data quality.", "Environment files hold secrets and are excluded from version control.", "Production errors avoid exposing stack traces."])

add_heading(doc, "Non-functional requirements", 1)
add_table(doc, ["Requirement", "Implementation"], [
    ["Usability", "Responsive navigation, filters, readable tables and clear status badges"],
    ["Performance", "Indexes, server-side search/filtering, aggregation, production build"],
    ["Reliability", "Schema validation, centralized errors, deterministic seed records"],
    ["Maintainability", "Separated models, routes, controllers, middleware and UI modules"],
    ["Portability", "Environment templates and standard npm commands"]], [1.4, 5.2])

add_heading(doc, "Testing strategy", 1)
doc.add_paragraph("Verification includes server syntax checks, a production React build, login and authorization scenarios, CRUD flows, filters, validation failures, responsive review, and rate-limit behavior. The repository contains eighteen detailed functional test cases.")
add_table(doc, ["Test focus", "Acceptance condition"], [
    ["Authentication", "Valid credentials open the dashboard; invalid credentials return 401"],
    ["Authorization", "Restricted role requests return 403"],
    ["Ticket workflow", "Create, assign, filter, resolve, and timestamp correctly"],
    ["Feedback", "Ratings derive the expected sentiment"],
    ["Build", "All server JavaScript parses and Vite production build succeeds"]], [1.7, 4.9])

add_heading(doc, "Installation and demonstration", 1)
for i, text in enumerate(["Install Node.js 20+, npm, and MongoDB or prepare MongoDB Atlas.", "Run npm run install:all in the project root.", "Copy server/.env.example and client/.env.example to .env files.", "Run npm run seed to load sample users, customers, tickets, interactions, feedback, and articles.", "Run npm run dev and open http://localhost:5173.", "Login as admin@caredesk.com with Admin@123 for the demonstration."], 1):
    p = doc.add_paragraph(style="List Number"); p.add_run(text)

add_heading(doc, "Limitations and future work", 1)
add_table(doc, ["Current limitation", "Future enhancement"], [
    ["Channels are recorded, not integrated", "Connect email, WhatsApp, telephony, and chat providers"],
    ["Simple due-date SLA", "Business-hours calendars and escalation notifications"],
    ["Operational analytics only", "Historical warehouse, scheduled reports, exports"],
    ["No attachment/audit subsystem", "Object storage, immutable audit trail, retention controls"],
    ["Manual classification", "AI-assisted routing and knowledge recommendations"]], [2.6, 4.0])

add_heading(doc, "Conclusion", 1)
doc.add_paragraph("The Customer Care Registry is a practical MERN solution that replaces fragmented service records with a secure, searchable workflow. It demonstrates database modeling, REST API design, authentication, authorization, responsive frontend development, analytics, documentation, and deployment readiness in one cohesive internship project.")
add_heading(doc, "Viva preparation", 1)
questions = [
    ("Why MongoDB?", "It supports flexible service records while Mongoose adds schemas, validation, relations, indexes, and aggregation."),
    ("Authentication versus authorization?", "Authentication verifies identity; authorization verifies permission for a requested operation."),
    ("Why JWT?", "It provides stateless API authentication with signed identity/role claims and expiry."),
    ("How is sentiment calculated?", "A Mongoose validation hook maps ratings 4–5 to Positive, 3 to Neutral, and 1–2 to Negative."),
    ("How are analytics produced?", "MongoDB aggregation groups tickets and feedback by status, priority, channel, agent, and rating."),
    ("How would it scale?", "Add pagination, caching, background jobs, managed MongoDB, object storage, and horizontal API replicas.")]
add_table(doc, ["Question", "Suggested answer"], questions, [2.1, 4.5])

doc.core_properties.title = "Customer Care Registry — MERN Internship Project Report"
doc.core_properties.subject = "Full-stack customer support management system"
doc.core_properties.author = "Internship Project"
if doc.paragraphs and not doc.paragraphs[-1].text:
    doc.paragraphs[-1].paragraph_format.space_after = Pt(0)
    doc.paragraphs[-1].paragraph_format.line_spacing = Pt(1)
    doc.paragraphs[-1].add_run().font.size = Pt(1)
doc.save(OUT)
print(OUT)
