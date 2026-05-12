import request from "supertest";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { makeAndPersistManyServices, makeAndPersistService } from "tests/factories/make-service.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("List all services", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterEach(async () => {
    await prisma.service.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to list all services available", async () => {
    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    await makeAndPersistService();
    await makeAndPersistService();

    const response = await request(app.server)
      .get("/services")
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(200);
    expect(response.body.services).toHaveLength(2);
  });

  //TODO VALIDAR COM SERVICE ACTIVE = FALSE
  it("Should return empty array if no have services avaliables", async () => {
    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const response = await request(app.server)
      .get("/services")
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      services: [],
    });
  });

  it("Should throw 401 error if send invalid token", async () => {
    const response = await request(app.server)
      .get("/services")
      .set("Authorization", `Bearer ${"invalid-token"}`)
      .send();

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "UNAUTHORIZED",
      message: "Invalid or expired token.",
    });
  });

  it("Should be able list all Services with max of 10 per page.", async () => {
    await makeAndPersistManyServices({ quantity: 20 });

    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const response = await request(app.server)
      .get("/services")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(200);
    expect(response.body.services).toHaveLength(10);
  });

  it("Should default to page 1 when page is not provided", async () => {
    await makeAndPersistManyServices({ quantity: 20 });

    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const response = await request(app.server)
      .get("/services")
      .query({ page: undefined })
      .set("Authorization", `Bearer ${token}`)
      .send();
    expect(response.status).toBe(200);
    expect(response.body.services).toHaveLength(10);
  });

  it("Should return error 400 if page number is invalid.", async () => {
    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const response = await request(app.server)
      .get("/services")
      .query({ page: "abc" })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "VALIDATION_ERROR",
      message: expect.any(String),
    });
  });

  it("Should return only remaining services when total exceeds page limit", async () => {
    await makeAndPersistManyServices({ quantity: 13 });

    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const response = await request(app.server)
      .get("/services")
      .query({ page: 2 })
      .set("Authorization", `Bearer ${token}`)
      .send();
    expect(response.status).toBe(200);
    expect(response.body.services).toHaveLength(3);
  });
});
