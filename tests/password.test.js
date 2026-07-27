const request = require("supertest");
const app = require("../src/app");

describe("Change Password API", () => {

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

});

it("should reject short new password", async () => {

  const res = await request(app)
    .patch("/api/auth/change-password")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      currentPassword: "123456",
      newPassword: "12",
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