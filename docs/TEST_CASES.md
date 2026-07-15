# Functional Test Cases

| ID | Area | Scenario | Expected result |
|---|---|---|---|
| TC-01 | Authentication | Login with seeded admin credentials | JWT is stored and dashboard opens |
| TC-02 | Authentication | Login with wrong password | 401 response and readable error |
| TC-03 | Authorization | Agent requests team administration | 403 response |
| TC-04 | Customer | Create customer with valid unique email | Record appears in customer list |
| TC-05 | Customer | Create duplicate email | 409 validation error |
| TC-06 | Customer | Search by company | Matching customers only |
| TC-07 | Ticket | Create Critical ticket | Unique reference and Critical badge shown |
| TC-08 | Ticket | Filter by In Progress | Only matching tickets shown |
| TC-09 | Ticket | Resolve a ticket | `resolvedAt` is populated and status changes |
| TC-10 | Interaction | Log outbound call with follow-up | Timeline shows summary and next action |
| TC-11 | Feedback | Save rating 5 | Sentiment becomes Positive |
| TC-12 | Feedback | Save rating 2 | Sentiment becomes Negative |
| TC-13 | Knowledge | Publish reviewed article | Status becomes Published |
| TC-14 | Analytics | Open dashboard after seed | KPI totals match stored sample data |
| TC-15 | API | Request protected endpoint without JWT | 401 response |
| TC-16 | Validation | Submit invalid ticket priority | 400 response |
| TC-17 | Responsive UI | Open at mobile width | Navigation and content remain usable |
| TC-18 | Security | Burst excessive API requests | Rate limiter returns 429 |

## Build verification

```bash
npm run check --prefix server
npm run build --prefix client
```

For an assessment demonstration: seed the database, log in as Admin, show KPIs, create a customer, register a ticket, add an interaction, record feedback, publish an article, and explain how the analytics change.
