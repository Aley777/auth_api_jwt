const request = require("supertest");
const app = require("../src/app");

describe("Delete Profile API", () => {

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