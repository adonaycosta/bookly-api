import { makeAppointment } from "tests/factories/make-appointment.js";
import { InMemoryAppointmentsRepository } from "tests/repositories/in-memory-appointments-repository.js";
import { InvalidPageNumberError } from "./errors/invalid-page-number-error.js";
import { FetchManyAppointmentsUseCase } from "./fetch-many-appointments.js";

describe("Fetch Many Appointments Use Case", () => {
  let appointmentsRepository: InMemoryAppointmentsRepository;
  let sut: FetchManyAppointmentsUseCase;

  beforeEach(() => {
    appointmentsRepository = new InMemoryAppointmentsRepository();
    sut = new FetchManyAppointmentsUseCase(appointmentsRepository);
  });

  it("Should be able to fetch all appointments.", async () => {
    for (let i = 0; i < 5; i++) {
      const appointment = await makeAppointment();

      await appointmentsRepository.create(appointment);
    }

    const result = await sut.execute({ page: 1 });

    expect(result.appointments).toHaveLength(5);
  });

  it("Should be able to fetch appointments and paginate result.", async () => {
    for (let i = 0; i < 13; i++) {
      const appointment = await makeAppointment({});

      await appointmentsRepository.create(appointment);
    }

    const result = await sut.execute({ page: 2 });

    expect(appointmentsRepository.items).toHaveLength(13);
    expect(result.appointments).toHaveLength(3);
  });

  it("Should return empty array when has no appointments to show.", async () => {
    const result = await sut.execute({ page: 1 });

    expect(appointmentsRepository.items).toHaveLength(0);
    expect(result.appointments).toEqual([]);
  });

  it("Should return error if page number is invalid.", async () => {
    for (let i = 0; i < 5; i++) {
      const appointment = await makeAppointment();

      await appointmentsRepository.create(appointment);
    }

    await expect(() => sut.execute({ page: -8 })).rejects.toBeInstanceOf(InvalidPageNumberError);
  });
});
