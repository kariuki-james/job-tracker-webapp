# Job Tracker Web App

Job Tracker Web App is a full-stack job application tracker for organizing applications, interviews, and offers in one workspace. It pairs a React single-page client with an Express REST API and MongoDB, combining JWT authentication, per-user job pipelines, and application statistics. The primary engineering goal is a secure, well-structured full-stack workflow that is simple to run and extend while practicing modern client architecture and API design.

## Architecture

```mermaid
flowchart LR
    Client["Client — React 19 / Vite SPA<br/>Redux Toolkit + React Router"]
    API["API — Node.js / Express 4<br/>JWT auth · Helmet · XSS sanitizer · rate limiting"]
    DB[("MongoDB Atlas<br/>Mongoose 9")]
    Client -->|"HTTP /api/v1 (Bearer JWT)"| API
    API --> DB
```

There is currently no cache or message queue layer: API reads and writes go directly to MongoDB. The Express server also serves the built React client from `client/build`, so a single process handles both the API and the SPA in production-style local runs.

## Tech Stack

- **Language & Framework:** JavaScript — Node.js / Express 4.22 API; React 19 / Vite 8 SPA with Redux Toolkit 2, React Router 7, styled-components 6, and Recharts 3
- **Database:** MongoDB Atlas with Mongoose 9
- **Caching & Messaging:** None currently; direct database access, with in-memory `express-rate-limit` for auth throttling
- **Security:** `jsonwebtoken` 9 and `bcryptjs` 3 for auth, `helmet` 9, `express-xss-sanitizer` 2, and `express-rate-limit` 8 (10 requests per 15 minutes on auth endpoints)
- **Infrastructure & Testing:** npm, Vite production build served by Express; no Docker, CI, or automated test suite is configured yet. Client Testing Library packages are installed for future tests, and current verification is manual/browser/curl smoke testing.

## Engineering Decisions & Trade-offs

1. **Stateless JWT Authentication**
   - **Choice:** Issue JWTs on register/login, hash passwords with bcryptjs, and verify Bearer tokens in Express middleware.
   - **Alternative Considered:** Server-side sessions stored in a shared session store.
   - **Trade-off / Why:** Stateless tokens need no session storage and keep the API simple to run. The trade-off is that issued tokens cannot be individually revoked before `JWT_LIFETIME` expires; a short lifetime limits exposure.

2. **MongoDB Document Model & Aggregation for Stats**
   - **Choice:** Store users and jobs in MongoDB with Mongoose schemas, scope every job query by `createdBy`, and compute status counts and monthly application totals with aggregation pipelines.
   - **Alternative Considered:** A relational database with normalized tables and SQL aggregate queries.
   - **Trade-off / Why:** Flexible documents and aggregation keep the schema and stats implementation compact for a small job tracker. The trade-off is weaker relational constraints than a relational database would provide; ownership is enforced in application queries rather than by joins/foreign keys.

3. **Single Express Service Serving the SPA and API**
   - **Choice:** Build the React client with Vite into `client/build` and serve it from Express alongside `/api/v1` routes, with a catch-all route for client-side routing.
   - **Alternative Considered:** Separately deployed frontend and API services with a reverse proxy or cross-origin configuration.
   - **Trade-off / Why:** One process is easier to run locally and deploy for a small app. The trade-off is tighter coupling to the build output path and a catch-all route that must not shadow API endpoints.

4. **Read-Only Demo User Protection**
   - **Choice:** Flag the seeded demo account in authentication middleware and reject write operations through `test-user` middleware.
   - **Alternative Considered:** Giving visitors a fresh isolated account per session or a separate restricted database role.
   - **Trade-off / Why:** A shared demo login is convenient and requires no provisioning, while read-only enforcement prevents visitors from modifying or deleting shared demo data. The trade-off is a hardcoded user ID check that must stay in sync with the seed script.

5. **No Cache or Queue Layer**
   - **Choice:** Query MongoDB directly and keep auth rate-limit state in memory.
   - **Alternative Considered:** Redis for caching/rate limiting and a background queue for heavier jobs.
   - **Trade-off / Why:** Avoiding extra infrastructure keeps the app small and easy to run. The trade-off is that rate-limit counters reset on restart and are not shared across multiple API instances, and database latency is paid on every request.

## Benchmarks & Performance

- **Test Setup:** Not measured yet. No benchmark scripts or load-test results are included in the repository.
- **Throughput:** Not measured.
- **Latency:** p50: not measured | p95: not measured | p99: not measured

To collect real numbers, seed a local/test database, authenticate a test user, and run a tool such as k6 or autocannon against `GET /api/v1/jobs` and `GET /api/v1/jobs/stats` for a fixed duration with a known number of virtual users. Record the hardware/runtime environment, virtual users, duration, requests/sec, and p50/p95/p99 latency here.

## Running Locally

### Prerequisites

- Node.js `20.19+` or `22.12+` (recommended: Node.js 22+) and npm
- A MongoDB connection string (MongoDB Atlas or a local MongoDB instance)

### Quick Start

```bash
git clone <your-repo-url>
cd job-tracker-webapp
npm install
npm --prefix client install
npm --prefix client run build
cp .env.example .env
# Edit .env with your MONGO_URI, JWT_SECRET, and JWT_LIFETIME
node seed-test-user.js   # optional: create the read-only demo user
npm start
```

Open http://localhost:3000.

- **Demo account (optional):** `testUser@test.com` / `secret` — read-only, so it can view jobs and stats but cannot create, edit, delete, or update profile data.
- **Backend development:** `npm run dev` runs Express with nodemon.
- **Client development:** `npm --prefix client run dev` starts the Vite dev server. No API proxy is configured in Vite yet, so use the built client served by Express for full-stack login and jobs flows.
- **Optional mock jobs:** `node populate.js` replaces all jobs with data from `mock-data.json` for the seeded demo user. This is destructive for existing jobs.

### Sample API Usage

Log in with the demo account:

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "testUser@test.com", "password": "secret"}'
```

Use the returned `user.token` to read jobs:

```bash
curl http://localhost:3000/api/v1/jobs \
  -H "Authorization: Bearer $TOKEN"
```

Register a regular account and create a job (the demo user is read-only):

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@example.com", "password": "secret123"}'

curl -X POST http://localhost:3000/api/v1/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"company": "Acme", "position": "Backend Engineer", "jobLocation": "Remote", "status": "pending", "jobType": "full-time"}'
```

Job endpoints also support search/filter/sort/pagination via query parameters on `GET /api/v1/jobs`, plus `GET /api/v1/jobs/stats`, `GET /api/v1/jobs/:id`, `PATCH /api/v1/jobs/:id`, and `DELETE /api/v1/jobs/:id`.
