import request from "supertest";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Deactivate Service(e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.service.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to deactivate service", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const createServiceResponse = await request(app.server)
      .post("/services")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 150,
        durationMinutes: 45,
      });

    const serviceId = createServiceResponse.body.service.id;

    const response = await request(app.server)
      .patch(`/services/${serviceId}/deactivate`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(204);
  });

  it("Should not be able to deactivate service if role is different to ADMIN", async () => {
    const { token } = await makeAuthenticatedUser(app, "STAFF");

    const createServiceResponse = await request(app.server)
      .post("/services")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "New Service",
        price: 150,
        durationMinutes: 45,
      });

    const serviceId = createServiceResponse.body.service.id;

    const response = await request(app.server)
      .patch(`/services/${serviceId}/deactivate`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      error: "FORBIDDEN",
      message: "You do not have permission to perform this action.",
    });
  });

  it("Should throw 404 error if service not found", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const response = await request(app.server)
      .patch(`/services/${"non-exist"}/deactivate`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: "SERVICE_NOT_FOUND",
      message: "Service not found.",
    });
  });

  it("Should throw 401 error if send invalid token", async () => {
    const response = await request(app.server)
      .patch(`/services/${"some-id"}/deactivate`)
      .set("Authorization", `Bearer ${"invalid-token"}`)
      .send();

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "UNAUTHORIZED",
      message: "Invalid or expired token.",
    });
  });
});
