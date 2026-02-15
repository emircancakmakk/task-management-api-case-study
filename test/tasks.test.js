const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/tasks.service");

beforeEach(() => {
  taskService._tasks.splice(0, taskService._tasks.length);
});

describe("Task API", () => {
  test("POST /tasks -> 201 creates a task with defaults", async () => {
    const res = await request(app).post("/tasks").send({ title: "Test Task" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("Test Task");
    expect(res.body.completed).toBe(false);
    expect(res.body).toHaveProperty("createdAt");
  });

  test("PATCH /tasks/:id with empty body -> 400", async () => {
    const created = await request(app).post("/tasks").send({ title: "A" });
    const id = created.body.id;

    const res = await request(app).patch(`/tasks/${id}`).send({});

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error.message");
  });

  test("DELETE /tasks/:id not found -> 404", async () => {
    const res = await request(app).delete("/tasks/non-existing-id");

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error.message");
  });
});
