import { PrismaAppointmentsRepository } from "@/infra/database/prisma/prisma-appointment-repository.js";
import { CancelAppointmentUseCase } from "@/use-cases/appointment/cancel-appointment.js";

export function makeCancelAppointmentUseCase() {
  const appointmentsRepository = new PrismaAppointmentsRepository();

  const cancelAppointmentUseCase = new CancelAppointmentUseCase(appointmentsRepository);

  return cancelAppointmentUseCase;
}
