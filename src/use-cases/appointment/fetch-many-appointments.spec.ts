import { makeManyAppointments } from "tests/factories/make-many-appointments.js";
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
    await makeManyAppointments({
      quantity: 5,
      repository: appointmentsRepository,
    });

    const result = await sut.execute({ page: 1 });

    expect(result.appointments).toHaveLength(5);
  });

  it("Should be able to fetch appointments and paginate result.", async () => {
    await makeManyAppointments({
      quantity: 13,
      repository: appointmentsRepository,
    });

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
    await makeManyAppointments({
      quantity: 5,
      repository: appointmentsRepository,
    });

    await expect(() => sut.execute({ page: -8 })).rejects.toBeInstanceOf(InvalidPageNumberError);
  });
});
