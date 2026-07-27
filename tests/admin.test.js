const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/user");

describe("Admin API", () => {

  const adminUser = {
    name: "Admin",
    email: "admin@test.com",
    password: "123456",
  };

  const normalUser = {
    name: "User",
    email: "user@test.com",
    password: "123456",
  };

  let adminToken;
  let userToken;

  beforeEach(async () => {

    // Admin oluştur
    await request(app)
      .post("/api/auth/register")
      .send(adminUser);

    // Rolünü admin yap
    await User.findOneAndUpdate(
      { email: adminUser.email },
      { role: "admin" }
    );

    const adminLogin = await request(app)
      .post("/api/auth/login")
      .send({
        email: adminUser.email,
        password: adminUser.password,
      });

    adminToken = adminLogin.body.accessToken;

    // Normal kullanıcı
    await request(app)
      .post("/api/auth/register")
      .send(normalUser);

    const userLogin = await request(app)
      .post("/api/auth/login")
      .send({
        email: normalUser.email,
        password: normalUser.password,
      });

    userToken = userLogin.body.accessToken;

  });

  it("should allow admin to get all users", async () => {

  const res = await request(app)
    .get("/api/auth/users")
    .set("Authorization", `Bearer ${adminToken}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(Array.isArray(res.body.users)).toBe(true);

});

it("should reject normal user", async () => {

  const res = await request(app)
    .get("/api/auth/users")
    .set("Authorization", `Bearer ${userToken}`);

  expect(res.statusCode).toBe(403);
  expect(res.body.success).toBe(false);

});

it("should reject request without token", async () => {

  const res = await request(app)
    .get("/api/auth/users");

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});

it("should reject invalid token", async () => {

  const res = await request(app)
    .get("/api/auth/users")
    .set("Authorization", "Bearer invalidtoken");

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});
});