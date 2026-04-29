import { Appointment, AppointmentsRepository } from "@/repositories/appointments-repository.js";
import { InvalidPageNumberError } from "./errors/invalid-page-number-error.js";

export type FetchManyAppointmentsUseCaseRequest = {
  page: number;
};

export type FetchManyAppointmentsUseCaseResponse = {
  appointments: Appointment[];
};

export class FetchManyAppointmentsUseCase {
  constructor(private appointmentsRepository: AppointmentsRepository) {}

  async execute({
    page = 1,
  }: FetchManyAppointmentsUseCaseRequest): Promise<FetchManyAppointmentsUseCaseResponse> {
    if (page < 1) {
      throw new InvalidPageNumberError();
    }

    const appointments = await this.appointmentsRepository.fetchMany(page);

    return {
      appointments,
    };
  }
}
