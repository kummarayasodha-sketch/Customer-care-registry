# Customer Care Registry

## Full-Stack MERN Internship Project Report

**Project type:** Web-based customer support management system  
**Technology:** MongoDB, Express, React, Node.js  
**Prepared for:** Internship evaluation and viva

## 1. Abstract

Customer service teams receive requests through multiple channels and often lose context when customer details, ticket updates, feedback, and internal notes are stored separately. The Customer Care Registry centralizes this information. It gives support staff a consistent record of every customer relationship and enables managers to identify delays, recurring pain points, and service trends.

The application uses a React dashboard, an Express REST API, MongoDB persistence, and JSON Web Token authentication. Admin, Manager, and Agent roles limit sensitive operations. The final system supports customer registration, ticket assignment and status tracking, interaction history, feedback sentiment, knowledge articles, team visibility, and operational analytics.

## 2. Problem statement

Manual spreadsheets and disconnected communication tools cause duplicate work, inconsistent responses, missed follow-ups, and weak reporting. A centralized registry is required to make ownership visible, preserve interaction history, and turn support activity into measurable service intelligence.

## 3. Objectives

- Maintain one reliable customer profile and contact history.
- Register, prioritize, assign, update, and resolve support tickets.
- Record communication across phone, email, chat, portal, and internal notes.
- Measure satisfaction and classify feedback sentiment automatically.
- Reuse approved solutions through a searchable knowledge base.
- Give managers workload, SLA, resolution, channel, and CSAT insights.
- Protect the system using authentication, authorization, validation, and secure defaults.

## 4. Scope

The system covers the internal workflow of a small or medium customer care team. It includes three roles and eight modules. It does not send real email/SMS, process payments, or provide AI-generated replies. These are suitable future extensions.

## 5. System architecture

```mermaid
flowchart LR
    U[Support user] --> R[React dashboard]
    R -->|HTTPS + JWT| E[Express REST API]
    E --> M[Mongoose models]
    M --> D[(MongoDB)]
    E --> A[Analytics aggregation]
```

The client is a single-page application. Axios sends authenticated requests to REST endpoints. Express routes forward requests to controllers, middleware verifies tokens and roles, Mongoose validates documents, and MongoDB stores the registry.

## 6. Functional modules

### 6.1 Authentication and roles

Users sign in with email and password. Passwords are hashed with bcrypt and never returned by the API. Successful login returns a signed JWT. Admin can manage all resources and users; Manager can supervise operations and reports; Agent can handle assigned service work.

### Demonstration accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@caredesk.com` | `Admin@123` |
| Manager | `manager@caredesk.com` | `Manager@123` |
| Agent | `rohan@caredesk.com` | `Agent@123` |
| Agent | `isha@caredesk.com` | `Agent@123` |
| Agent | `kabir@caredesk.com` | `Agent@123` |

The deterministic seed resets the demonstration collections and creates 5 users, 6 customers, 8 tickets, 6 interactions, 5 feedback entries, and 5 knowledge articles. These credentials and records are intended only for development, evaluation, and viva demonstrations.

### 6.2 Dashboard

The dashboard summarizes open tickets, overdue work, resolution rate, average first response, CSAT, channel mix, priority distribution, and recent activity. This creates a quick operational briefing at the beginning of a shift.

### 6.3 Customer registry

Each record contains contact details, organization, service tier, status, CSAT, tags, and last-contact date. Search supports customer name, company, and email.

### 6.4 Ticket management

Tickets have a unique reference, subject, description, status, priority, channel, owner, SLA due date, tags, response time, and resolution time. Filters allow staff to focus on status, priority, or search terms.

### 6.5 Interaction history

Agents log calls, emails, chats, portal messages, and internal notes. Each entry includes direction, summary, related customer/ticket, next action, and follow-up time.

### 6.6 Feedback

Feedback stores a one-to-five rating, comment, source, customer, and ticket. Sentiment is derived as Positive for ratings 4–5, Neutral for 3, and Negative for 1–2.

### 6.7 Knowledge base

Articles store a title, category, excerpt, full content, author, views, helpful votes, and Draft/Review/Published state. This promotes consistent answers and reduces repeat investigation.

### 6.8 Analytics and team

MongoDB aggregation calculates totals and distributions. Workload data groups active tickets by agent. The team view shows role, specialty, availability, and assignment load.

## 7. Data model

```mermaid
erDiagram
    USER ||--o{ TICKET : assigned
    USER ||--o{ INTERACTION : records
    USER ||--o{ KNOWLEDGE_ARTICLE : authors
    CUSTOMER ||--o{ TICKET : raises
    CUSTOMER ||--o{ INTERACTION : receives
    CUSTOMER ||--o{ FEEDBACK : submits
    TICKET ||--o{ INTERACTION : contains
    TICKET ||--o| FEEDBACK : receives
```

| Entity | Important fields |
|---|---|
| User | name, email, password, role, status, specialty, isActive |
| Customer | name, company, email, phone, tier, status, csat, tags |
| Ticket | reference, customer, subject, status, priority, channel, assignedTo, dueAt |
| Interaction | customer, ticket, agent, type, direction, summary, nextAction |
| Feedback | customer, ticket, rating, sentiment, comment, source |
| KnowledgeArticle | title, category, content, status, views, helpfulCount, author |

## 8. Ticket workflow

```mermaid
stateDiagram-v2
    [*] --> Open
    Open --> InProgress: agent starts work
    InProgress --> Pending: waiting for customer
    Pending --> InProgress: customer responds
    InProgress --> Resolved: solution delivered
    Resolved --> Closed: confirmation received
    Resolved --> InProgress: issue reopens
    Closed --> [*]
```

## 9. API design

All endpoints use the `/api` prefix. Protected routes require `Authorization: Bearer <token>`. Controllers return a consistent JSON envelope with `success`, `message`, and `data`. See `API_DOCUMENTATION.md` for the endpoint catalog.

## 10. Security design

- bcrypt password hashing with a strong work factor
- signed JWT with configurable expiry
- role-based route authorization
- Helmet response headers
- API rate limiting
- CORS restricted to the configured client URL
- Mongoose validation and enums
- centralized error handling without stack traces in production
- secrets stored in `.env` and excluded from version control

## 11. Non-functional requirements

| Requirement | Implementation |
|---|---|
| Usability | Responsive sidebar, readable tables, filters, clear statuses |
| Performance | Indexed identifiers/search fields and server-side queries |
| Reliability | Schema validation, centralized errors, deterministic seed data |
| Maintainability | Separate models, routes, controllers, middleware, and UI modules |
| Security | Authentication, roles, hashing, headers, rate limits, CORS |
| Portability | Environment templates and standard npm commands |

## 12. Testing strategy

Testing combines syntax checks, a production frontend build, authentication/authorization scenarios, CRUD validation, filter checks, responsive layout review, and negative/error cases. Detailed acceptance cases are provided in `TEST_CASES.md`.

## 13. Installation and execution

Install Node.js and MongoDB, run `npm run install:all`, copy both `.env.example` files to `.env`, run `npm run seed`, and start the project with `npm run dev`. The frontend opens on port 5173 and the API on port 5001.

## 14. Limitations

- Communication channels are recorded but not connected to real providers.
- SLA rules use ticket due dates rather than a configurable business-hours calendar.
- Analytics are operational summaries rather than a historical warehouse.
- The demonstration uses local/Atlas MongoDB without multi-region replication.

## 15. Future enhancements

- email, WhatsApp, telephony, and chatbot integrations
- configurable SLA policies and escalation notifications
- AI-assisted classification and suggested knowledge articles
- customer self-service portal
- file attachments and audit trail
- scheduled reports and exports
- automated unit, integration, and end-to-end test suites

## 16. Conclusion

The Customer Care Registry demonstrates a practical MERN application with real business value. It replaces fragmented customer-care records with a secure, searchable workflow and exposes the indicators managers need to improve service quality. The modular structure supports further development without redesigning the core system.

## 17. Viva questions

1. Why was MongoDB selected? It maps naturally to flexible support records and Mongoose provides schema validation plus aggregation.
2. How is authentication different from authorization? Authentication verifies identity; authorization checks whether that identity has permission for an operation.
3. Why use JWT? It supports stateless API authentication and can carry identity/role claims with an expiry.
4. How is sentiment calculated? A Mongoose validation hook maps ratings to Positive, Neutral, or Negative.
5. How are analytics produced? MongoDB aggregation groups ticket and feedback data by status, priority, channel, agent, and rating.
6. How would the system scale? Add pagination, caching, background jobs, managed MongoDB, object storage, and horizontal API replicas.
