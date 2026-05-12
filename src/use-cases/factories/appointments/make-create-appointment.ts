import { PrismaAppointmentsRepository } from "@/infra/database/prisma/prisma-appointment-repository.js";
import { PrismaServiceRepository } from "@/infra/database/prisma/prisma-service-repository.js";
import { PrismaStaffRepository } from "@/infra/database/prisma/prisma-staff-repository.js";
import { PrismaUsersRepository } from "@/infra/database/prisma/prisma-users-repository.js";
import { CreateAppointmentsUseCase } from "@/use-cases/appointment/create-appointment.js";

export function makeCreateAppointmentsUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const staffRepository = new PrismaStaffRepository();
  const servicesRepository = new PrismaServiceRepository();
  const appointmentsRepository = new PrismaAppointmentsRepository();

  const createAppointmenteUseCase = new CreateAppointmentsUseCase(
    usersRepository,
    staffRepository,
    servicesRepository,
    appointmentsRepository,
  );

  return createAppointmenteUseCase;
}
