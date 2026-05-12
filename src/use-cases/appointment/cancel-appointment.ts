import { ForbiddenError } from "@/infra/middlewares/errors/forbidden-error.js";
import { Appointment, AppointmentsRepository } from "@/repositories/appointments-repository.js";
import { AppointmentCannotBeCancelledError } from "./errors/appointment-cannot-be-cancelled-error .js";
import { AppointmentNotFoundError } from "./errors/appointment-not-found-error.js";
import { LateCancellationError } from "./errors/late-cancelation-error.js";

export type CancelAppointmentUseCaseRequest = {
  id: string;
  customerId: string;
};

export type CancelAppointmentUseCaseResponse = {
  cancelledAppointment: Appointment;
};

export class CancelAppointmentUseCase {
  constructor(private appointmentsRepository: AppointmentsRepository) {}

  async execute({
    id,
    customerId,
  }: CancelAppointmentUseCaseRequest): Promise<CancelAppointmentUseCaseResponse> {
    const appointment = await this.appointmentsRepository.findById(id);

    if (!appointment) {
      throw new AppointmentNotFoundError();
    }

    if (appointment.customerId !== customerId) {
      throw new ForbiddenError();
    }

    if (appointment.status !== "PENDING" && appointment.status !== "CONFIRMED") {
      throw new AppointmentCannotBeCancelledError();
    }

    const diffTimeInMs = appointment.startAt.getTime() - Date.now();

    const CANCELLATION_LIMIT_IN_HOURS = 2;
    const TWO_HOURS_IN_MS = CANCELLATION_LIMIT_IN_HOURS * 60 * 60 * 1000;

    if (diffTimeInMs < TWO_HOURS_IN_MS) {
      throw new LateCancellationError();
    }

    const cancelledAppointment = await this.appointmentsRepository.cancel(id);

    if (!cancelledAppointment) {
      throw new AppointmentNotFoundError();
    }

    return {
      cancelledAppointment,
    };
  }
}
