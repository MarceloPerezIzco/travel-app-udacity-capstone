import request from "supertest";
import { app } from "./server.js";

describe("Express server", () => {
  test("GET /api/health should return ok true", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });
});