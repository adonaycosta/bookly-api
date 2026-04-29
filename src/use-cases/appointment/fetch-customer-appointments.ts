import { Appointment, AppointmentsRepository } from "@/repositories/appointments-repository.js";
import { UsersRepository } from "@/repositories/users-repository.js";
import { CustomerNotFoundError } from "./errors/customer-not-found-error.js";
import { InvalidPageNumberError } from "./errors/invalid-page-number-error.js";

export type FetchCustomerAppointmentsUseCaseRequest = {
  customerId: string;
  page: number;
};

export type FetchCustomerAppointmentsUseCaseResponse = {
  appointments: Appointment[];
};

export class FetchCustomerAppointmentsUseCase {
  constructor(
    private appointmentsRepository: AppointmentsRepository,
    private usersRepository: UsersRepository,
  ) {}

  async execute({
    customerId,
    page = 1,
  }: FetchCustomerAppointmentsUseCaseRequest): Promise<FetchCustomerAppointmentsUseCaseResponse> {
    if (page < 1) {
      throw new InvalidPageNumberError();
    }

    const customer = await this.usersRepository.findById(customerId);

    if (!customer || customer.role !== "CUSTOMER") {
      throw new CustomerNotFoundError();
    }

    const appointments = await this.appointmentsRepository.fetchByCustomerId({ customerId, page });

    return {
      appointments,
    };
  }
}
