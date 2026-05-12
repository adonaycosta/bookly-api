import { makeAppointment } from "tests/factories/make-appointment.js";
import { InMemoryAppointmentsRepository } from "tests/repositories/in-memory-appointments-repository.js";
import { vi } from "vitest";
import { CancelAppointmentUseCase } from "./cancel-appointment.js";
import { AppointmentCannotBeCancelledError } from "./errors/appointment-cannot-be-cancelled-error .js";
import { AppointmentNotFoundError } from "./errors/appointment-not-found-error.js";
import { LateCancellationError } from "./errors/late-cancelation-error.js";

describe("Cancel Appointment Use Case", () => {
  let appointmentsRepository: InMemoryAppointmentsRepository;
  let sut: CancelAppointmentUseCase;

  beforeEach(() => {
    appointmentsRepository = new InMemoryAppointmentsRepository();
    sut = new CancelAppointmentUseCase(appointmentsRepository);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["PENDING", { status: "PENDING" }],
    ["CONFIRMED", { status: "CONFIRMED" }],
  ] as const)("Should be able to cancel Appointment.", async (_, correctlyStatus) => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-10T11:00:00Z"));

    const appointment = await makeAppointment({
      id: "1",
      startAt: new Date("2026-05-10T13:00:00Z"),
      customerId: "1",
      ...correctlyStatus,
    });

    await appointmentsRepository.create(appointment);

    await sut.execute({
      id: appointment.id,
      customerId: "1",
    });

    expect(appointmentsRepository.items[0].status).toBe("CANCELLED");
    expect(appointmentsRepository.items[0].updatedAt).toBeTruthy();
  });

  it("Should not be able to cancel appointment if not exists", async () => {
    await expect(() =>
      sut.execute({
        id: "non-exist",
        customerId: "1",
      }),
    ).rejects.toBeInstanceOf(AppointmentNotFoundError);
  });

  it("Should not be able to cancel appointment less than 2 hours before start time.", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-10T11:00:00Z"));

    const appointment = await makeAppointment({
      id: "1",
      customerId: "1",
      startAt: new Date("2026-05-10T12:00:00Z"),
    });

    await appointmentsRepository.create(appointment);

    await expect(() =>
      sut.execute({
        id: appointment.id,
        customerId: "1",
      }),
    ).rejects.toBeInstanceOf(LateCancellationError);

    expect(appointmentsRepository.items[0].updatedAt).toBeNull();
  });

  it.each([
    ["CHECKED_IN", { status: "CHECKED_IN" }],
    ["COMPLETED", { status: "COMPLETED" }],
    ["CANCELLED", { status: "CANCELLED" }],
    ["NO_SHOW", { status: "NO_SHOW" }],
    ["RESCHEDULED", { status: "RESCHEDULED" }],
  ] as const)("Should not be able to cancel appointment when status is %s.", async (_, invalidStatus) => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-10T11:00:00Z"));

    const appointment = await makeAppointment({
      id: "1",
      customerId: "1",
      startAt: new Date("2026-05-10T13:00:00Z"),
      ...invalidStatus,
    });

    await appointmentsRepository.create(appointment);

    await expect(() =>
      sut.execute({
        id: appointment.id,
        customerId: "1",
      }),
    ).rejects.toBeInstanceOf(AppointmentCannotBeCancelledError);

    expect(appointmentsRepository.items[0].updatedAt).toBeNull();
  });
});
