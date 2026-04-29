import { randomUUID } from "node:crypto";
import { makeAppointment } from "tests/factories/make-appointment.js";
import { makeUser } from "tests/factories/make-user.js";
import { InMemoryAppointmentsRepository } from "tests/repositories/in-memory-appointments-repository.js";
import { InMemoryUsersRepository } from "tests/repositories/in-memory-users-repositoy.js";
import { CustomerNotFoundError } from "./errors/customer-not-found-error.js";
import { InvalidPageNumberError } from "./errors/invalid-page-number-error.js";
import { FetchCustomerAppointmentsUseCase } from "./fetch-customer-appointments.js";

describe("Fetch Customer Appointments Use Case", () => {
  let appointmentsRepository: InMemoryAppointmentsRepository;
  let usersRepository: InMemoryUsersRepository;
  let sut: FetchCustomerAppointmentsUseCase;

  beforeEach(() => {
    appointmentsRepository = new InMemoryAppointmentsRepository();
    usersRepository = new InMemoryUsersRepository();
    sut = new FetchCustomerAppointmentsUseCase(appointmentsRepository, usersRepository);
  });

  it("Should be able to fetch appointments for customer.", async () => {
    const customer = await makeUser({
      id: "1",
    });

    await usersRepository.create(customer);

    const appointment1 = await makeAppointment({
      customerId: customer.id,
    });

    const appointment2 = await makeAppointment({
      customerId: customer.id,
    });
    const appointment3 = await makeAppointment({
      customerId: randomUUID(),
    });

    await appointmentsRepository.create(appointment1);
    await appointmentsRepository.create(appointment2);
    await appointmentsRepository.create(appointment3);

    const result = await sut.execute({ customerId: customer.id, page: 1 });

    expect(appointmentsRepository.items).toHaveLength(3);
    expect(result.appointments).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ customerId: "1" }),
        expect.objectContaining({ customerId: "1" }),
      ]),
    );
  });

  it("Should be able to fetch appointments for customer and paginate result.", async () => {
    const customer = await makeUser({
      id: "1",
    });

    await usersRepository.create(customer);

    for (let i = 0; i < 13; i++) {
      const appointment = await makeAppointment({
        customerId: customer.id,
      });

      await appointmentsRepository.create(appointment);
    }

    const result = await sut.execute({ customerId: customer.id, page: 2 });

    expect(appointmentsRepository.items).toHaveLength(13);
    expect(result.appointments).toHaveLength(3);
  });

  it("Should not be able to fetch appointments for non-existing customer.", async () => {
    const customer = await makeUser();

    await usersRepository.create(customer);

    const appointment = await makeAppointment({
      customerId: customer.id,
    });

    await appointmentsRepository.create(appointment);

    await expect(() => sut.execute({ customerId: "inexist", page: 2 })).rejects.toBeInstanceOf(
      CustomerNotFoundError,
    );

    expect(appointmentsRepository.items).toHaveLength(1);
  });

  it("Should return empty array when customer has no appointments.", async () => {
    const customer = await makeUser();

    await usersRepository.create(customer);

    const result = await sut.execute({ customerId: customer.id, page: 1 });

    expect(appointmentsRepository.items).toHaveLength(0);
    expect(result.appointments).toEqual([]);
  });

  it("Should return error if page number is invalid.", async () => {
    const customer = await makeUser({
      id: "1",
    });

    await usersRepository.create(customer);

    for (let i = 0; i < 5; i++) {
      const appointment = await makeAppointment({
        customerId: customer.id,
      });

      await appointmentsRepository.create(appointment);
    }

    await expect(() => sut.execute({ customerId: customer.id, page: -5 })).rejects.toBeInstanceOf(
      InvalidPageNumberError,
    );
  });
});
