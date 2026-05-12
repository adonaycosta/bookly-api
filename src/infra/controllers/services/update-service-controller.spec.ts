import request from "supertest";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { makeAndPersistService } from "tests/factories/make-service.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Update Service(e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.service.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to update service", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const { service } = await makeAndPersistService({
      name: "Service name",
      price: 60,
      durationMinutes: 45,
    });

    const response = await request(app.server)
      .patch(`/services/${service.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 240,
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      service: expect.objectContaining({
        id: expect.any(String),
        name: "New Service",
        price: 240,
        durationMinutes: 45,
      }),
    });
  });

  it("Should not be able to update service without login", async () => {
    const response = await request(app.server).patch(`/services/any-id`).send({
      price: 45,
    });

    expect(response.statusCode).toBe(401);
    expect(response.body).toEqual({
      error: "UNAUTHORIZED",
      message: "Invalid or expired token.",
    });
  });

  it.each([
    ["send empty name", { name: "        " }],
    ["NaN price", { price: "25" }],
    ["decimal time duration", { durationMinutes: 45.5 }],
    ["NaN duration", { durationMinutes: "25" }],
    ["negative price", { price: -55 }],
  ])("Should throw validation error when %s", async (_, invalidZodParameters) => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const { service } = await makeAndPersistService();

    const response = await request(app.server)
      .patch(`/services/${service.id}`)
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
    ["duration <15 minutes", { durationMinutes: 10 }, "INVALID_SERVICE_DURATION"],
  ])("Should throw 422 error when %s", async (_, input, expectedError) => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const { service } = await makeAndPersistService();

    const response = await request(app.server)
      .patch(`/services/${service.id}`)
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

  it("Should throw 404 if not found service", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const response = await request(app.server)
      .patch(`/services/${"inexist-id"}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 240,
      });

    expect(response.statusCode).toBe(404);
    expect(response.body).toEqual({
      error: "SERVICE_NOT_FOUND",
      message: expect.any(String),
    });
  });

  it("Should throw 422 when no fields are provided for update", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const { service } = await makeAndPersistService({});

    const response = await request(app.server)
      .patch(`/services/${service.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(response.statusCode).toBe(422);
    expect(response.body).toEqual({
      error: "NO_FIELDS_TO_UPDATE",
      message: expect.any(String),
    });
  });
});
