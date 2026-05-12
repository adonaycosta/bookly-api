import { FastifyReply, FastifyRequest } from "fastify";
import { ServicePresenter } from "@/infra/presenters/service-presenter.js";
import { makeListServicesUseCase } from "@/use-cases/factories/service/make-list-service.js";
import { ListServiceQueryParams } from "./schemas/list-service-schemas.js";

export async function listServiceController(
  request: FastifyRequest<{ Querystring: ListServiceQueryParams }>,
  reply: FastifyReply,
) {
  const { page } = request.query;

  const listServiceUseCase = makeListServicesUseCase();

  const { services } = await listServiceUseCase.execute({
    page,
  });

  return reply.status(200).send({
    services: services.map(ServicePresenter.toHTTP),
  });
}
