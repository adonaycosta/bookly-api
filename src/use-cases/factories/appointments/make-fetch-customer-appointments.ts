import { PrismaAppointmentsRepository } from "@/infra/database/prisma/prisma-appointment-repository.js";
import { PrismaUsersRepository } from "@/infra/database/prisma/prisma-users-repository.js";
import { FetchCustomerAppointmentsUseCase } from "@/use-cases/appointment/fetch-customer-appointments.js";

export function makeFetchCustomerAppointmentsUseCase() {
  const appointmentsRepository = new PrismaAppointmentsRepository();
  const usersRepository = new PrismaUsersRepository();

  const fetchCustomerAppointmentsUseCase = new FetchCustomerAppointmentsUseCase(
    appointmentsRepository,
    usersRepository,
  );

  return fetchCustomerAppointmentsUseCase;
}
