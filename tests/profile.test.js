const request = require("supertest");
const app = require("../src/app");

describe("Profile API", () => {

    const testUser = {
  name: "Aleyna",
  email: "aleyna@test.com",
  password: "123456",
};

let accessToken;

beforeEach(async () => {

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

describe("GET /api/auth/profile", () => {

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

});

it("should reject invalid token", async () => {

  const res = await request(app)
    .get("/api/auth/profile")
    .set("Authorization", "Bearer invalidtoken");

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});
});

describe("PATCH /api/auth/profile", () => {

    it("should update user profile", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      name: "Aleyna Updated",
      email: "updated@test.com",
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);

  expect(res.body.user.name).toBe("Aleyna Updated");
  expect(res.body.user.email).toBe("updated@test.com");

});

it("should update only name", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      name: "Yeni İsim",
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.user.name).toBe("Yeni İsim");

});

it("should reject invalid email", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      email: "abc",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject duplicate email", async () => {

  await request(app)
    .post("/api/auth/register")
    .send({
      name: "Second User",
      email: "second@test.com",
      password: "123456",
    });

  const res = await request(app)
    .patch("/api/auth/profile")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      email: "second@test.com",
    });

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});

it("should reject update without token", async () => {

  const res = await request(app)
    .patch("/api/auth/profile")
    .send({
      name: "Yeni",
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});
});
});