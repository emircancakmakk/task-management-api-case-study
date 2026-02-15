# Task Management API

A minimal REST API for managing tasks, built with Node.js and Express. Tasks are stored in memory—no database required.

---

## 1. Project Overview

This API exposes CRUD operations for tasks. You can create tasks with a title and optional completion flag, list them (with optional filtering by `completed`), update a task by ID, and delete a task. Each task has a server-generated UUID, title, `completed` flag (default `false`), and `createdAt` timestamp.

**Endpoints:**

| Method | Path           | Description        |
|--------|----------------|--------------------|
| POST   | `/tasks`       | Create a task      |
| GET    | `/tasks`       | List tasks         |
| PATCH  | `/tasks/:id`   | Update a task      |
| DELETE | `/tasks/:id`   | Delete a task      |

---

## 2. Architecture & Approach

- **In-memory storage:** Chosen to keep the project dependency-free and easy to run anywhere. Data is lost on restart; the focus is on API design, validation, and structure rather than persistence.

- **Layered structure:** Requests flow **routes → controller → service**. Routes define HTTP mapping; controllers handle request/response and validation; the service holds business logic and the in-memory store. This keeps responsibilities clear and the service easy to swap for a real store later.

- **Validation at controller level:** Input is validated in the controller before calling the service. Controllers return appropriate status codes (e.g. 400 for bad input, 404 for missing resources) and delegate only valid operations to the service.

- **Centralized error middleware:** A single error-handling middleware catches errors thrown from controllers/services and sends a consistent JSON error response and status code. This avoids duplicated error handling and keeps responses uniform.

---

## 3. Key Decisions & Challenges

- **Server-side UUID:** Task IDs are generated with `crypto.randomUUID()` on the server so clients cannot guess or override IDs, keeping the model consistent and secure.

- **Simple storage for MVP:** In-memory storage keeps the scope minimal and makes it easy to add a database layer later by replacing only the service implementation.

- **Validation without external libraries:** Validation is implemented with plain JavaScript (e.g. checking `title` presence and type, PATCH body non-empty). This avoids extra dependencies while keeping the API strict enough for real use.

- **Test isolation:** The in-memory store is reset between tests (e.g. via the service’s internal store) so each test runs against a clean state and results are deterministic.

---

## 4. AI Usage

AI was used to help structure the project (routes, controllers, services, middlewares), refine validation logic and edge-case handling, improve test coverage and isolation, and to draft this README.

---

## 5. How to Run

**Prerequisites:** Node.js 18+.

```bash
# Install dependencies
npm install

# Development (with auto-reload)
npm run dev

# Production
npm start

# Tests
npm test
```

**Docker:**

```bash
# Build
docker build -t task-management-api .

# Run (API on port 3000)
docker run -p 3000:3000 task-management-api
```

---

## 6. Example Requests

Base URL: `http://localhost:3000` (or your host).

**Create a task**

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Review pull request"}'
```

**List all tasks**

```bash
curl http://localhost:3000/tasks
```

**List only completed tasks**

```bash
curl "http://localhost:3000/tasks?completed=true"
```

**Update a task** (replace `:id` with a real task ID)

```bash
curl -X PATCH http://localhost:3000/tasks/:id \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated title", "completed": true}'
```

**Delete a task**

```bash
curl -X DELETE http://localhost:3000/tasks/:id
```

---

## 7. Repository Structure

```
task-management-api/
├── src/
│   ├── app.js              # Express app, routes, middleware wiring
│   ├── server.js           # HTTP server entry
│   ├── routes/
│   │   └── tasks.routes.js
│   ├── controllers/
│   │   └── tasks.controller.js
│   ├── services/
│   │   └── tasks.service.js
│   └── middlewares/
│       └── error.middleware.js
├── test/
│   └── tasks.test.js
├── package.json
├── Dockerfile
└── README.md
```

---

## License

ISC
