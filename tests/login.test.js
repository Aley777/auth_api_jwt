const request = require("supertest");
const app = require("../src/app");

describe("POST /api/auth/login", () => {

    const testUser = {
  name: "Aleyna",
  email: "aleyna@test.com",
  password: "123456",
};

beforeEach(async () => {
  await request(app)
    .post("/api/auth/register")
    .send(testUser);
});

it("should login successfully", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: testUser.email,
      password: testUser.password,
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);

  expect(res.body.accessToken).toBeDefined();
  expect(res.body.refreshToken).toBeDefined();

});

it("should reject wrong password", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: testUser.email,
      password: "wrongpassword",
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});

it("should reject non-existing user", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: "nouser@test.com",
      password: "123456",
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});

it("should reject invalid email format", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: "abc",
      password: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.errors).toBeDefined();

});

it("should reject missing password", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: testUser.email,
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject missing email", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      password: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});
});