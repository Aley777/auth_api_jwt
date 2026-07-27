const request = require("supertest");
const app = require("../src/app");

describe("POST /api/auth/register", () => {

    it("should create a new user", async () => {

  const res = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test User",
      email: `test${Date.now()}@mail.com`,
      password: "123456",
    });

  expect(res.statusCode).toBe(201);
  expect(res.body.success).toBe(true);
  expect(res.body.user.name).toBe("Test User");

});

it("should reject duplicate email", async () => {

  const user = {
    name: "Test User",
    email: "duplicate@test.com",
    password: "123456",
  };

  await request(app)
    .post("/api/auth/register")
    .send(user);

  const res = await request(app)
    .post("/api/auth/register")
    .send(user);

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject invalid email", async () => {

  const res = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test",
      email: "abc",
      password: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject short password", async () => {

  const res = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test",
      email: "test@test.com",
      password: "12",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject empty name", async () => {

  const res = await request(app)
    .post("/api/auth/register")
    .send({
      name: "",
      email: "test@test.com",
      password: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});
});