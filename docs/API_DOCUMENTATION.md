# REST API Reference

Base URL: `http://localhost:5001/api`

Protected requests require `Authorization: Bearer <JWT>`. Lists support query parameters such as `page`, `limit`, `search`, `status`, and `priority` where applicable.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/health` | Service health check | Public |
| POST | `/auth/login` | Sign in and receive JWT | Public |
| GET | `/auth/me` | Current user profile | Authenticated |
| GET/POST | `/customers` | List or create customers | Authenticated |
| GET/PATCH/DELETE | `/customers/:id` | Read, update, or delete customer | Delete: Admin/Manager |
| GET/POST | `/tickets` | List or create tickets | Authenticated |
| GET/PATCH/DELETE | `/tickets/:id` | Read, update, or delete ticket | Delete: Admin/Manager |
| GET/POST | `/interactions` | List or log interactions | Authenticated |
| GET/PATCH/DELETE | `/interactions/:id` | Manage interaction | Authenticated |
| GET/POST | `/feedback` | List or record feedback | Authenticated |
| GET/PATCH/DELETE | `/feedback/:id` | Manage feedback | Authenticated |
| GET/POST | `/knowledge` | List or create articles | Authenticated |
| GET/PATCH/DELETE | `/knowledge/:id` | Manage article | Authenticated |
| GET | `/analytics/overview` | KPI and distribution summary | Authenticated |
| GET | `/analytics/trends` | Time-based service trends | Authenticated |
| GET | `/users` | Team directory/workload | Admin/Manager |
| POST | `/users` | Create team member | Admin |
| PATCH/DELETE | `/users/:id` | Update/deactivate member | Admin |

## Example login

```http
POST /api/auth/login
Content-Type: application/json

{"email":"admin@caredesk.com","password":"Admin@123"}
```

## Seeded login accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@caredesk.com` | `Admin@123` |
| Manager | `manager@caredesk.com` | `Manager@123` |
| Agent | `rohan@caredesk.com` | `Agent@123` |
| Agent | `isha@caredesk.com` | `Agent@123` |
| Agent | `kabir@caredesk.com` | `Agent@123` |

The full seed contains 5 users, 6 customers, 8 tickets, 6 interactions, 5 feedback entries, and 5 knowledge articles. Run `npm run seed` from the project root to reset and recreate all demonstration records.

## Example response envelope

```json
{
  "success": true,
  "message": "Tickets retrieved",
  "data": { "items": [], "pagination": { "page": 1, "pages": 1, "total": 0 } }
}
```

Typical error codes are 400 for invalid input, 401 for missing/invalid authentication, 403 for insufficient role, 404 for an unknown record, 409 for duplicate data, and 500 for unexpected server errors.
