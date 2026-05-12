import request from "supertest";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Create Service(e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.service.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to create service", async () => {
    const { token } = await makeAuthenticatedUser(app);

    const response = await request(app.server)
      .post("/services")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 150,
        durationMinutes: 45,
      });

    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual({
      service: expect.objectContaining({
        id: expect.any(String),
        name: "New Service",
        price: 150,
        durationMinutes: 45,
      }),
    });
  });

  it("Should not be able to create service without login", async () => {
    const response = await request(app.server).post("/services").send({
      name: "New Service",
      price: 150,
      durationMinutes: 45,
    });

    expect(response.statusCode).toBe(401);
    expect(response.body).toEqual({
      error: "UNAUTHORIZED",
      message: "Invalid or expired token.",
    });
  });

  it.each([
    ["send empty name", { name: "        " }],
    ["undefined price", { price: undefined }],
    ["NaN price", { price: "25" }],
    ["decimal time duration", { durationMinutes: 45.5 }],
    ["NaN duration", { durationMinutes: "25" }],
  ])("Should throw validation error when %s", async (_, invalidZodParameters) => {
    const { token } = await makeAuthenticatedUser(app);

    const response = await request(app.server)
      .post("/services")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 150,
        durationMinutes: 45,
        ...invalidZodParameters,
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({
      error: "VALIDATION_ERROR",
      message: expect.any(String),
    });
  });

  it.each([
    ["send name <5 characters", { name: "test" }, "INVALID_SERVICE_NAME"],
    ["negative price", { price: -55 }, "INVALID_SERVICE_PRICE"],
    ["duration <15 minutes", { durationMinutes: 10 }, "INVALID_SERVICE_DURATION"],
  ])("Should throw 422 error when %s", async (_, input, expectedError) => {
    const { token } = await makeAuthenticatedUser(app);

    const response = await request(app.server)
      .post("/services")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 150,
        durationMinutes: 45,
        ...input,
      });

    expect(response.statusCode).toBe(422);
    expect(response.body.error).toBe(expectedError);
  });
});
