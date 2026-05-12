import { FastifyReply, FastifyRequest } from "fastify";
import { AppointmentPresenter } from "@/infra/presenters/appointment-presenter.js";
import { makeFetchManyAppointmentsUseCase } from "@/use-cases/factories/appointments/make-fetch-many-appointments.js";
import { FetchManyAppointmentsQueryParams } from "./schemas/fetch-many-appointments-schemas.js";

export async function fetchManyAppointmentsController(
  request: FastifyRequest<{ Querystring: FetchManyAppointmentsQueryParams }>,
  reply: FastifyReply,
) {
  const { page } = request.query;

  const fetchManyAppointmentsUseCase = makeFetchManyAppointmentsUseCase();

  const { appointments } = await fetchManyAppointmentsUseCase.execute({ page });

  return reply.status(200).send({
    appointments: appointments.map(AppointmentPresenter.toHTTP),
  });
}
