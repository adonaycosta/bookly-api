import { FastifyReply, FastifyRequest } from "fastify";
import { makeCancelAppointmentUseCase } from "@/use-cases/factories/appointments/make-cancel-appointment.js";
import { CancelAppointmentParams } from "./schemas/cancel-appointment-schemas.js";

export async function cancelAppointmentController(
  request: FastifyRequest<{ Params: CancelAppointmentParams }>,
  reply: FastifyReply,
) {
  const { id } = request.params;

  const customerId = request.user.sub;

  const cancelAppointmentUseCase = makeCancelAppointmentUseCase();

  await cancelAppointmentUseCase.execute({
    id,
    customerId,
  });

  return reply.status(204).send();
}
