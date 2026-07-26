require("dotenv").config();

const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../src/app");
const connectDB = require("../src/config/db");

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

let testUser = {
  name: "Aleyna",
  email: "login@test.com",
  password: "123456",
};

describe("Auth API", () => {

  describe("GET /", () => {

    it("should return API status", async () => {

      const res = await request(app).get("/");

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Auth API is running 🚀");

    });

  });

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
      expect(res.body.user.email).toContain("@mail.com");

    });

    it("should not register with an existing email", async () => {

      const user = {
        name: "Aleyna",
        email: `duplicate${Date.now()}@mail.com`,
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
      expect(res.body.message).toBe("Email already exists");

    });

    it("should reject invalid email", async () => {

      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "invalid-email",
          password: "123456",
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();

    });

    it("should reject short password", async () => {

      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: `short${Date.now()}@mail.com`,
          password: "123",
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();

    });

    it("should reject empty name", async () => {

      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "",
          email: `empty${Date.now()}@mail.com`,
          password: "123456",
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();

    });

  });

  describe("POST /api/auth/login", () => {

  beforeEach(async () => {

    // Kullanıcı varsa sil
    await mongoose.connection.collection("users").deleteMany({
      email: testUser.email,
    });

    // Yeni kullanıcı oluştur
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
  expect(res.body.message).toBe("Invalid email or password");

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
  expect(res.body.message).toBe("Invalid email or password");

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
  expect(res.body.errors).toBeDefined();

});

it("should reject missing email", async () => {

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      password: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.errors).toBeDefined();

});

});

});