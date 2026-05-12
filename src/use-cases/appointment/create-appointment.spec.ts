import { makeService } from "tests/factories/make-service.js";
import { makeUser } from "tests/factories/make-user.js";
import { InMemoryAppointmentsRepository } from "tests/repositories/in-memory-appointments-repository.js";
import { InMemoryServicesRepository } from "tests/repositories/in-memory-services-repository.js";
import { InMemoryStaffRepository } from "tests/repositories/in-memory-staff-repository.js";
import { InMemoryUsersRepository } from "tests/repositories/in-memory-users-repository.js";
import { vi } from "vitest";
import { ServiceNotFoundError } from "../service/errors/service-not-found-error.js";
import { CreateAppointmentsUseCase } from "./create-appointment.js";
import { AppointmentConflictError } from "./errors/appointment-conflict-error.js";
import { AppointmentInPastError } from "./errors/appointment-in-past-error.js";
import { CustomerNotFoundError } from "./errors/customer-not-found-error.js";
import { InactiveServiceError } from "./errors/inactive-service-error.js";
import { StaffMemberNotFoundError } from "./errors/staff-member-not-found-error.js";

describe("Create Appointment Use Case", () => {
  let appointmentsRepository: InMemoryAppointmentsRepository;
  let usersRepository: InMemoryUsersRepository;
  let servicesRepository: InMemoryServicesRepository;
  let staffRepository: InMemoryStaffRepository;
  let sut: CreateAppointmentsUseCase;

  beforeEach(() => {
    appointmentsRepository = new InMemoryAppointmentsRepository();
    usersRepository = new InMemoryUsersRepository();
    servicesRepository = new InMemoryServicesRepository();
    staffRepository = new InMemoryStaffRepository(usersRepository.items);
    sut = new CreateAppointmentsUseCase(
      usersRepository,
      staffRepository,
      servicesRepository,
      appointmentsRepository,
    );
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("Should be able to create new Appointment.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T10:00:00Z"),
    });

    expect(appointmentsRepository.items).toHaveLength(1);
    expect(appointmentsRepository.items[0].status).toBe("PENDING");
  });

  it("Should allow scheduling when previous appointment is CANCELLED.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T11:00:00Z"),
    });

    appointmentsRepository.items[0].status = "CANCELLED";

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T11:00:00Z"),
    });

    expect(appointmentsRepository.items).toHaveLength(2);
    expect(appointmentsRepository.items[0].status).toBe("CANCELLED");
    expect(appointmentsRepository.items[1].status).toBe("PENDING");
  });

  it("Should be able to create new Appointment in same time, but different days.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-08T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T10:00:00Z"),
    });

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-11T10:00:00Z"),
    });

    expect(appointmentsRepository.items).toHaveLength(2);
  });

  it("Should allow appointment when starts exactly after previous ends.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T11:00:00Z"),
    });

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T11:45:00Z"),
    });

    expect(appointmentsRepository.items).toHaveLength(2);
  });

  it("Should be able to create new Appointment in same time, but different staff members.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember1 = await makeUser({
      id: "1",
      role: "STAFF",
    });

    const staffMember2 = await makeUser({
      id: "2",
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember1);
    await usersRepository.create(staffMember2);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember1.id,
      startAt: new Date("2026-05-10T11:00:00Z"),
    });

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember2.id,
      startAt: new Date("2026-05-10T11:00:00Z"),
    });

    expect(appointmentsRepository.items).toHaveLength(2);
  });

  it("Should not allow scheduling in the past.", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-05-10T11:00:00"));

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        customerId: customer.id,
        serviceId: service.id,
        staffId: staffMember.id,
        startAt: new Date("2026-05-10T10:59:00"),
      }),
    ).rejects.toBeInstanceOf(AppointmentInPastError);
  });

  it("Should not be able to create new Appointment if time slot is already booked.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await sut.execute({
      customerId: customer.id,
      serviceId: service.id,
      staffId: staffMember.id,
      startAt: new Date("2026-05-10T11:00:00"),
    });

    await expect(() =>
      sut.execute({
        customerId: customer.id,
        serviceId: service.id,
        staffId: staffMember.id,
        startAt: new Date("2026-05-10T11:25:00"),
      }),
    ).rejects.toBeInstanceOf(AppointmentConflictError);

    expect(appointmentsRepository.items).toHaveLength(1);
  });

  it("Should not be able to create new Appointment if customer not found.", async () => {
    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(staffMember);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        customerId: "inexist",
        serviceId: service.id,
        staffId: staffMember.id,
        startAt: new Date("2026-05-10T10:25:00"),
      }),
    ).rejects.toBeInstanceOf(CustomerNotFoundError);
  });

  it("Should not be able to create new Appointment if staff member not found.", async () => {
    const customer = await makeUser();

    await usersRepository.create(customer);

    const service = await makeService({
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        customerId: customer.id,
        serviceId: service.id,
        staffId: "inexist",
        startAt: new Date("2026-05-10T10:25:00"),
      }),
    ).rejects.toBeInstanceOf(StaffMemberNotFoundError);
  });

  it("Should not be able to create new Appointment if service not found.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    await expect(() =>
      sut.execute({
        customerId: customer.id,
        serviceId: "inexist",
        staffId: staffMember.id,
        startAt: new Date("2026-05-10T10:25:00"),
      }),
    ).rejects.toBeInstanceOf(ServiceNotFoundError);
  });

  it("Should not be able to create new Appointment if service is inactive.", async () => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-05-10T10:00:00Z");

    const customer = await makeUser();

    const staffMember = await makeUser({
      role: "STAFF",
    });

    await usersRepository.create(customer);
    await usersRepository.create(staffMember);

    const service = await makeService({
      active: false,
      durationMinutes: 45,
    });

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        customerId: customer.id,
        serviceId: service.id,
        staffId: staffMember.id,
        startAt: new Date("2026-05-10T10:25:00"),
      }),
    ).rejects.toBeInstanceOf(InactiveServiceError);
  });
});
