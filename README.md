# Customer Care Registry — MERN Internship Project

A full-stack customer support management system for registering customers, tracking tickets, recording interactions, collecting feedback, maintaining knowledge articles, and monitoring service performance.

## Highlights

- JWT login with Admin, Manager, and Agent roles
- Customer directory with tier, risk status, tags, CSAT, and contact history
- Ticket lifecycle: Open → In Progress → Pending → Resolved → Closed
- Interaction timeline for calls, emails, chats, portal updates, and internal notes
- Feedback and automatic sentiment classification
- Knowledge base with Draft, Review, and Published workflows
- Analytics for ticket status, priority, channel, CSAT, SLA, and agent workload
- Responsive React dashboard with MongoDB-backed REST APIs
- Seed data, report, presentation, diagrams, API reference, and test cases

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Axios, Recharts, Lucide |
| Backend | Node.js, Express, JWT, bcrypt, Helmet, rate limiting |
| Database | MongoDB with Mongoose ODM |
| Architecture | REST API, MVC-style server structure, role-based access control |

## Quick start

Prerequisites: Node.js 20+, npm, and MongoDB Community Server (or MongoDB Atlas).

1. Open a terminal in the project root and install everything:

   ```bash
   npm run install:all
   ```

2. Copy the environment templates:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

3. Ensure MongoDB is running. The default connection is `mongodb://127.0.0.1:27017/customer_care_registry`.

4. Load demonstration data:

   ```bash
   npm run seed
   ```

5. Start both applications:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`.

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@caredesk.com | Admin@123 |
| Manager | manager@caredesk.com | Manager@123 |
| Agent | rohan@caredesk.com | Agent@123 |
| Agent | isha@caredesk.com | Agent@123 |
| Agent | kabir@caredesk.com | Agent@123 |

Running `npm run seed` resets the demonstration collections and loads:

- 5 users
- 6 customers
- 8 tickets
- 6 interactions
- 5 feedback entries
- 5 knowledge articles

Change all demonstration passwords and `JWT_SECRET` before a real deployment.

## Main commands

```bash
npm run dev       # React and Express development servers
npm run seed      # reset and load demonstration records
npm run build     # production frontend build
npm run server    # backend only
npm run client    # frontend only
```

## Project structure

```text
Customer-Care-Registry-MERN/
├── client/                 React dashboard
│   └── src/
│       ├── api/            Axios client and token handling
│       ├── components/     Application shell/navigation
│       ├── context/        Authentication state
│       └── pages/          Feature modules
├── server/                 Express REST API
│   └── src/
│       ├── config/         MongoDB connection
│       ├── controllers/    Business logic
│       ├── middleware/     Auth and error handling
│       ├── models/         Mongoose schemas
│       └── routes/         API endpoints
└── docs/                   Report, diagrams, API, and test cases
```

## Internship submission files

- `docs/Customer_Care_Registry_Project_Report.docx` — formatted project report
- `docs/Customer_Care_Registry_Viva_Presentation.pptx` — viva presentation
- `docs/PROJECT_DOCUMENTATION.md` — editable report source
- `docs/API_DOCUMENTATION.md` — REST endpoint reference
- `docs/TEST_CASES.md` — functional test cases

## Academic note

This project uses synthetic names and demonstration data. It is suitable for academic presentation, extension, and local evaluation; production use requires secure secret management, HTTPS, managed database backups, audit logging, and organization-specific privacy controls.
