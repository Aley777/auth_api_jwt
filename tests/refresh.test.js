const request = require("supertest");
const app = require("../src/app");

describe("Refresh Token API", () => {

  const testUser = {
    name: "Aleyna",
    email: "aleyna@test.com",
    password: "123456",
  };

  let refreshToken;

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

      console.log(loginRes.body);

    refreshToken = loginRes.body.refreshToken;

  });

  it("should generate new access token", async () => {

  const res = await request(app)
    .post("/api/auth/refresh-token")
    .send({
      refreshToken,
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.success).toBe(true);
  expect(res.body.accessToken).toBeDefined();

});

it("should reject invalid refresh token", async () => {

  const res = await request(app)
    .post("/api/auth/refresh-token")
    .send({
      refreshToken: "invalidtoken",
    });

  expect(res.statusCode).toBe(401);
  expect(res.body.success).toBe(false);

});

it("should reject missing refresh token", async () => {

  const res = await request(app)
    .post("/api/auth/refresh-token")
    .send({});

  expect(res.statusCode).toBe(400);
  expect(res.body.success).toBe(false);

});
});