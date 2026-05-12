import request from "supertest";
import { makeAuthenticatedUser } from "tests/factories/make-authenticated-user.js";
import { makeAndPersistService } from "tests/factories/make-service.js";
import { makeAndPersistUser } from "tests/factories/make-user.js";
import { app } from "@/app.js";
import { prisma } from "@/infra/database/prisma.js";

describe("Create Appointment(e2e)", () => {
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

  it("Should be able to create appointment", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token, user } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T14:30:00.000Z",
      });

    expect(result.status).toBe(201);
    expect(result.body).toEqual({
      appointment: expect.objectContaining({
        customerId: user.id,
        staffId: staffMemberId,
        serviceId: service.id,
        durationMinutes: service.durationMinutes,
        status: "PENDING",
        startAt: "2026-05-12T14:30:00.000Z",
      }),
    });
  });

  it("Should not be able to create appointment without login", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const result = await request(app.server).post("/appointments").send({
      staffId: staffMemberId,
      serviceId: service.id,
      startAt: "2026-05-12T14:30:00.000Z",
    });

    expect(result.status).toBe(401);
    expect(result.body).toEqual({
      error: "UNAUTHORIZED",
      message: expect.any(String),
    });
  });

  it("Should not be able to create appointment if service is inactive", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService({
      active: false,
    });

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T14:30:00.000Z",
      });

    expect(result.status).toBe(422);
    expect(result.body).toEqual({
      error: "INACTIVED_SERVICE",
      message: expect.any(String),
    });
  });

  it("Should not be create an appointment for an already occupied time slot", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService({
      durationMinutes: 30,
    });

    await request(app.server).post("/appointments").set("Authorization", `Bearer ${token}`).send({
      staffId: staffMemberId,
      serviceId: service.id,
      startAt: "2026-05-12T14:30:00.000Z",
    });

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T14:59:00.000Z",
      });

    expect(result.status).toBe(422);
    expect(result.body).toEqual({
      error: "APPOINTMENT_CONFLICT",
      message: expect.any(String),
    });
  });

  it("Should not consider adjacent appointments as conflict", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService({
      durationMinutes: 30,
    });

    await request(app.server).post("/appointments").set("Authorization", `Bearer ${token}`).send({
      staffId: staffMemberId,
      serviceId: service.id,
      startAt: "2026-05-12T14:30:00.000Z",
    });

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T15:00:00.000Z",
      });

    expect(result.status).toBe(201);
  });

  it.each([
    ["staffId number", { staffId: 123 }],
    ["staffId undefined", { staffId: undefined }],
    ["serviceId number", { serviceId: 123 }],
    ["serviceId undefined", { serviceId: undefined }],
    ["startAt string", { startAt: "string" }],
    ["startAt without time", { startAt: "2026-05-12" }],
  ])("Should return validation error for invalid request body: %s", async (_, invalidZodParameters) => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService({
      durationMinutes: 30,
    });

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T15:00:00.000Z",
        ...invalidZodParameters,
      });

    expect(result.status).toBe(400);
  });

  it("Should not allow scheduling in the past.", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-12T10:30:00.000Z"));

    const { token } = await makeAuthenticatedUser(app);

    const staffMember = await makeAndPersistUser({
      role: "STAFF",
    });

    const staffMemberId = staffMember.user.id;

    const { service } = await makeAndPersistService();

    const result = await request(app.server)
      .post("/appointments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        staffId: staffMemberId,
        serviceId: service.id,
        startAt: "2026-05-12T10:00:00.000Z",
      });

    expect(result.status).toBe(422);
    expect(result.body).toEqual({
      error: "APPOINTMENT_IN_PAST_ERROR",
      message: expect.any(String),
    });
  });
});
