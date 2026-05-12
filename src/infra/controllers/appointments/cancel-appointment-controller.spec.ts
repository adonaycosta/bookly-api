import request from "supertest";
import { makeAndPersistAppointment } from "tests/factories/make-appointment.js";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { makeAndPersistService } from "tests/factories/make-service.js";
import { makeAndPersistUser } from "tests/factories/make-user.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Cancel Appointment(e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.appointment.deleteMany();
    await prisma.service.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("Should be able to cancel appointment", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token, user } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const { appointment } = await makeAndPersistAppointment({
      customerId: user.id,
      serviceId: service.id,
      staffId: staffMemberId,
      startAt: new Date("2026-05-12T14:30:00.000Z"),
    });

    const result = await request(app.server)
      .patch(`/appointments/${appointment.id}/cancel`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(204);
  });

  it("Should not be able to cancel appointment without login", async () => {
    const result = await request(app.server)
      .patch(`/appointments/${"any-appointment-id"}/cancel`)
      .set("Authorization", `Bearer ${"invalid-token"}`)
      .send();

    expect(result.status).toBe(401);
    expect(result.body).toEqual({
      error: "UNAUTHORIZED",
      message: expect.any(String),
    });
  });

  it("Should not allow user to cancel another user's appointment", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const anotherCustomer = await makeAndPersistUser({
      id: "1",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const { appointment } = await makeAndPersistAppointment({
      customerId: anotherCustomer.user.id,
      serviceId: service.id,
      staffId: staffMemberId,
      startAt: new Date("2026-05-12T14:30:00.000Z"),
    });

    const result = await request(app.server)
      .patch(`/appointments/${appointment.id}/cancel`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(403);
    expect(result.body).toEqual({
      error: "FORBIDDEN",
      message: expect.any(String),
    });
  });

  it("Should not be able to cancel appointment if status different to PENDING or CONFIRMED", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token, user } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const { appointment } = await makeAndPersistAppointment({
      customerId: user.id,
      serviceId: service.id,
      staffId: staffMemberId,
      status: "CHECKED_IN",
      startAt: new Date("2026-05-12T14:30:00.000Z"),
    });

    const result = await request(app.server)
      .patch(`/appointments/${appointment.id}/cancel`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(422);
    expect(result.body).toEqual({
      error: "INVALID_STATUS",
      message: expect.any(String),
    });
  });

  it("Should not be able to cancel appointment 2 hours before start", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token, user } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const { appointment } = await makeAndPersistAppointment({
      customerId: user.id,
      serviceId: service.id,
      staffId: staffMemberId,
      startAt: new Date("2026-05-12T11:30:00.000Z"),
    });

    const result = await request(app.server)
      .patch(`/appointments/${appointment.id}/cancel`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(422);
    expect(result.body).toEqual({
      error: "LATE_CANCELLATION",
      message: expect.any(String),
    });
  });

  it("Should throw 404 error if appointment not found", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token, user } = await makeAuthenticatedUser(app);

    const result = await request(app.server)
      .patch(`/appointments/${"inexist-appointment-id"}/cancel`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(result.status).toBe(404);
    expect(result.body).toEqual({
      error: "APPOINTMENT_NOT_FOUND",
      message: expect.any(String),
    });
  });
});
