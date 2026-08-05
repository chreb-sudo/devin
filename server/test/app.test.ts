import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import { TodoStore } from "../src/todos.js";

describe("Task API", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp(new TodoStore());
  });

  it("reports health", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("starts with an empty task list", async () => {
    const res = await request(app).get("/api/todos");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates a task", async () => {
    const res = await request(app).post("/api/todos").send({ title: "Write docs" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Write docs", completed: false });
    expect(res.body.id).toBeTypeOf("string");
  });

  it("rejects an empty title", async () => {
    const res = await request(app).post("/api/todos").send({ title: "   " });
    expect(res.status).toBe(400);
  });

  it("toggles and deletes a task", async () => {
    const created = await request(app).post("/api/todos").send({ title: "Ship it" });
    const id = created.body.id;

    const toggled = await request(app).patch(`/api/todos/${id}`);
    expect(toggled.status).toBe(200);
    expect(toggled.body.completed).toBe(true);

    const deleted = await request(app).delete(`/api/todos/${id}`);
    expect(deleted.status).toBe(204);

    const list = await request(app).get("/api/todos");
    expect(list.body).toEqual([]);
  });

  it("returns 404 for unknown tasks", async () => {
    expect((await request(app).patch("/api/todos/nope")).status).toBe(404);
    expect((await request(app).delete("/api/todos/nope")).status).toBe(404);
  });
});
