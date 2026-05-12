import { PrismaAppointmentsRepository } from "@/infra/database/prisma/prisma-appointment-repository.js";
import { FetchManyAppointmentsUseCase } from "@/use-cases/appointment/fetch-many-appointments.js";

export function makeFetchManyAppointmentsUseCase() {
  const appointmentsRepository = new PrismaAppointmentsRepository();

  const fetchManyAppointmentsUseCase = new FetchManyAppointmentsUseCase(appointmentsRepository);

  return fetchManyAppointmentsUseCase;
}
