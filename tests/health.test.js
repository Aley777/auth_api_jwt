const request = require("supertest");
const app = require("../src/app");

describe("GET /", () => {
  it("should return API status", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe("Auth API is running 🚀");
  });
});