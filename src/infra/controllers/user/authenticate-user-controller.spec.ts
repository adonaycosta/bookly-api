import request from "supertest";
import { makeAndPersistUser } from "tests/factories/make-user.js";
import { app } from "@/app.js";
import { prisma } from "../../database/prisma.js";

describe("Register User(e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to authenticate user.", async () => {
    await makeAndPersistUser({
      email: "john@email.com",
      password: "1234567",
    });

    const response = await request(app.server).post("/login").send({
      email: "john@email.com",
      password: "1234567",
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      token: expect.any(String),
    });
  });

  it.each([
    ["email", { email: "wrong@email.com" }],
    ["password", { password: "12345678" }],
  ])("Should not be able to authenticate user with invalid credentials: (%s).", async (_, invalidCredentials) => {
    await makeAndPersistUser({
      email: "john@email.com",
      password: "1234567",
    });

    const response = await request(app.server)
      .post("/login")
      .send({
        email: "john@email.com",
        password: "1234567",
        ...invalidCredentials,
      });

    expect(response.statusCode).toBe(401);
    expect(response.body).toEqual({
      error: "INVALID_CREDENTIALS",
      message: "Invalid credentials.",
    });
  });

  it.each([
    ["email", { email: "wrong-format.com" }],
    ["password", { password: "123" }],
  ])("Should not be able to authenticate invalid Zod parameters: (%s).", async (_, invalidZodParameters) => {
    await makeAndPersistUser({
      email: "john@email.com",
      password: "1234567",
    });

    const response = await request(app.server)
      .post("/login")
      .send({
        email: "john@email.com",
        password: "1234567",
        ...invalidZodParameters,
      });

    expect(response.statusCode).toBe(400);
  });
});
