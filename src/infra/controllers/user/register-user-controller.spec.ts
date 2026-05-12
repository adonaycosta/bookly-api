import request from "supertest";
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

  it("Should be able to register user.", async () => {
    const response = await request(app.server).post("/user").send({
      name: "John Doe",
      email: "john@email.com",
      password: "1234567",
    });

    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual({
      user: {
        id: expect.any(String),
        name: "John Doe",
        email: "john@email.com",
      },
    });
  });

  it("Should not be able to register user twice with same email.", async () => {
    await request(app.server).post("/user").send({
      name: "John Doe",
      email: "john@email.com",
      password: "1234567",
    });

    const response = await request(app.server).post("/user").send({
      name: "John Doe",
      email: "john@email.com",
      password: "1234567",
    });

    expect(response.statusCode).toBe(409);
    expect(response.body).toEqual({
      error: "EMAIL_ALREADY_EXISTS",
      message: "E-mail: john@email.com already in use.",
    });
  });

  it.each([
    ["name", { name: "    " }],
    ["password", { password: "123456" }],
    ["email", { email: "email@test" }],
  ])("Should not be able to register with invalid format %s", async (_, invalidFormatValues) => {
    const response = await request(app.server)
      .post("/user")
      .send({
        name: "John Doe",
        email: "john@email.com",
        password: "1234567",
        ...invalidFormatValues,
      });

    expect(response.statusCode).toBe(400);
  });
});
