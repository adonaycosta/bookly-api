import { FastifyReply, FastifyRequest } from "fastify";
import { AppointmentPresenter } from "@/infra/presenters/appointment-presenter.js";
import { makeFetchCustomerAppointmentsUseCase } from "@/use-cases/factories/appointments/make-fetch-customer-appointments.js";
import { FetchCustomerAppointmensQuery } from "./schemas/fetch-customer-appointments-schemas.js";

export async function fetchCustomerAppointmentsController(
  request: FastifyRequest<{ Querystring: FetchCustomerAppointmensQuery }>,
  reply: FastifyReply,
) {
  const customerId = request.user.sub;
  const { page } = request.query;

  const fetchCustomerAppointmentsUseCase = makeFetchCustomerAppointmentsUseCase();

  const { appointments } = await fetchCustomerAppointmentsUseCase.execute({
    customerId,
    page,
  });

  return reply.status(200).send({
    appointments: appointments.map(AppointmentPresenter.toHTTP),
  });
}
