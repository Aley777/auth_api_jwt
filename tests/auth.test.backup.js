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

beforeEach(async () => {
  await mongoose.connection.dropDatabase();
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
    await mongoose.connection.collection("users").deleteMany({});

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

describe("GET /api/auth/profile", () => {

  let accessToken;

  beforeEach(async () => {

    // Eski kullanıcıyı temizle
    await mongoose.connection.collection("users").deleteMany({});

    // Kullanıcı oluştur
    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    // Login ol
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    accessToken = loginRes.body.accessToken;

  });

  it("should return current user profile", async () => {

    const res = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe(testUser.email);

  });

  it("should reject request without token", async () => {

  const res = await request(app)
    .get("/api/auth/profile");

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);
  expect(res.body.message).toBe("No token provided");

});

it("should reject invalid token", async () => {

  const res = await request(app)
    .get("/api/auth/profile")
    .set("Authorization", "Bearer invalidtoken");

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);
  expect(res.body.message).toBe("Invalid token");

});

});

describe("PATCH /api/auth/profile", () => {

  let accessToken;

  beforeEach(async () => {

    await mongoose.connection.collection("users").deleteMany({});

    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    accessToken = loginRes.body.accessToken;

  });

it("should update user profile", async () => {

  const updatedEmail = `updated${Date.now()}@test.com`;

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      name: "Aleyna Updated",
      email: updatedEmail,
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(res.body.user.name).toBe("Aleyna Updated");
  expect(res.body.user.email).toBe(updatedEmail);

});

it("should reject update without token", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .send({
      name: "Yeni İsim"
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});

it("should reject invalid email", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      email: "abc"
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.errors).toBeDefined();

});

it("should reject duplicate email", async () => {

  await request(app)
    .post("/api/auth/register")
    .send({
      name: "Another User",
      email: "another@test.com",
      password: "123456"
    });

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      email: "another@test.com"
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.message).toBe("Email already in use");

});

it("should update only name", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      name: "Only Name Updated"
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.user.name).toBe("Only Name Updated");
  expect(res.body.user.email).toBe(testUser.email);

});
});

describe("PATCH /api/auth/change-password", () => {

  let accessToken;

  beforeEach(async () => {

    await mongoose.connection.collection("users").deleteMany({});

    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    accessToken = loginRes.body.accessToken;

  });

it("should change password successfully", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      currentPassword: "123456",
      newPassword: "654321",
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(res.body.message).toBe("Password changed successfully");

});

it("should reject wrong current password", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      currentPassword: "wrongpassword",
      newPassword: "654321",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.message).toBe("Current password is incorrect");

});

it("should reject same password", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      currentPassword: "123456",
      newPassword: "123456",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.message).toBe(
    "New password must be different from current password"
  );

});

it("should reject short new password", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      currentPassword: "123456",
      newPassword: "123",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);
  expect(res.body.errors).toBeDefined();

});

it("should reject request without token", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .send({
      currentPassword: "123456",
      newPassword: "654321",
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});
});

describe("DELETE /api/auth/profile", () => {

  let accessToken;

  beforeEach(async () => {

    await mongoose.connection.collection("users").deleteMany({});

    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    accessToken = loginRes.body.accessToken;

  });

  it("should delete current user", async () => {

    const res = await request(app)
      .delete("/api/auth/profile")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe("Account deleted successfully");

  });

  it("should not login after account deletion", async () => {

    await request(app)
      .delete("/api/auth/profile")
      .set("Authorization", `Bearer ${accessToken}`);

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    expect(loginRes.statusCode).toBe(401);
    expect(loginRes.body.success).toBe(false);

  });

  it("should reject delete without token", async () => {

    const res = await request(app)
      .delete("/api/auth/profile");

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);

  });

  it("should reject invalid token", async () => {

    const res = await request(app)
      .delete("/api/auth/profile")
      .set("Authorization", "Bearer invalidtoken");

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);

  });

});

});