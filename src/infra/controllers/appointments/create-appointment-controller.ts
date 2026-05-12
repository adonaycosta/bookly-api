import { FastifyReply, FastifyRequest } from "fastify";
import { AppointmentPresenter } from "@/infra/presenters/appointment-presenter.js";
import { makeCreateAppointmentsUseCase } from "@/use-cases/factories/appointments/make-create-appointment.js";
import { CreateAppointmentBody } from "./schemas/create-appointment-schemas.js";

export async function createAppointmentsController(
  request: FastifyRequest<{ Body: CreateAppointmentBody }>,
  reply: FastifyReply,
) {
  const { serviceId, staffId, startAt } = request.body;

  const parsedStartAt = new Date(startAt);

  const createAppointmenteUseCase = makeCreateAppointmentsUseCase();

  const { appointment } = await createAppointmenteUseCase.execute({
    customerId: request.user.sub,
    serviceId,
    staffId,
    startAt: parsedStartAt,
  });

  return reply.status(201).send({
    appointment: AppointmentPresenter.toHTTP(appointment),
  });
}
