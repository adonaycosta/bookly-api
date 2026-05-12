import request from "supertest";
import { makeAndPersistManyAppointments } from "tests/factories/make-appointment.js";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { makeAndPersistService } from "tests/factories/make-service.js";
import { makeAndPersistUser } from "tests/factories/make-user.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Fetch many appointments", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterEach(async () => {
    await prisma.appointment.deleteMany();
    await prisma.service.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should return all appointments", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const customer = await makeAndPersistUser();
    const customerId = customer.user.id;

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    await makeAndPersistManyAppointments({
      quantity: 8,
      override: {
        staffId: staffMemberId,
        serviceId: service.id,
        customerId: customerId,
      },
    });

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(200);
    expect(result.body.appointments).toHaveLength(8);
  });

  it("Should not be able to list all appointments without login", async () => {
    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${"inexist-token"}`)
      .send();

    expect(result.status).toBe(401);
    expect(result.body).toEqual({
      error: "UNAUTHORIZED",
      message: expect.any(String),
    });
  });

  it("Should return forbidden error if user is CUSTOMER", async () => {
    const { token } = await makeAuthenticatedUser(app, "CUSTOMER");

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(403);
    expect(result.body).toEqual({
      error: "FORBIDDEN",
      message: expect.any(String),
    });
  });

  it("Should return forbidden error if user is STAFF MEMBER", async () => {
    const { token } = await makeAuthenticatedUser(app, "STAFF");

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(403);
    expect(result.body).toEqual({
      error: "FORBIDDEN",
      message: expect.any(String),
    });
  });

  it("Should return only 10 appointments per page", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const customer = await makeAndPersistUser();
    const customerId = customer.user.id;

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    await makeAndPersistManyAppointments({
      quantity: 15,
      override: {
        staffId: staffMemberId,
        serviceId: service.id,
        customerId: customerId,
      },
    });

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(200);
    expect(result.body.appointments).toHaveLength(10);
  });

  it("Should return remaining appointments on the last page", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const customer = await makeAndPersistUser();
    const customerId = customer.user.id;

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    await makeAndPersistManyAppointments({
      quantity: 15,
      override: {
        staffId: staffMemberId,
        serviceId: service.id,
        customerId: customerId,
      },
    });

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 2 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(200);
    expect(result.body.appointments).toHaveLength(5);
  });

  it("Should return first page if dont send page number", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const customer = await makeAndPersistUser();
    const customerId = customer.user.id;

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    await makeAndPersistManyAppointments({
      quantity: 6,
      override: {
        staffId: staffMemberId,
        serviceId: service.id,
        customerId: customerId,
      },
    });

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: undefined })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(200);
    expect(result.body.appointments).toHaveLength(6);
  });

  it("Should return validation error if page is invalid", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const customer = await makeAndPersistUser();
    const customerId = customer.user.id;

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    await makeAndPersistManyAppointments({
      quantity: 6,
      override: {
        staffId: staffMemberId,
        serviceId: service.id,
        customerId: customerId,
      },
    });

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: "invalid-page" })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(400);
    expect(result.body).toEqual({
      error: "VALIDATION_ERROR",
      message: expect.any(String),
    });
  });

  it("Should return empty array if no have appointments to show", async () => {
    const { token } = await makeAuthenticatedUser(app, "ADMIN");

    const result = await request(app.server)
      .get("/appointments")
      .query({ page: 1 })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(200);
    expect(result.body).toEqual({
      appointments: [],
    });
  });
});
