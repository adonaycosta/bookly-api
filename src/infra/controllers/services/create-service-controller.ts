import { FastifyReply, FastifyRequest } from "fastify";
import { makeCreateService } from "@/use-cases/factories/service/make-create-service.js";
import { ServicePresenter } from "../../presenters/service-presenter.js";
import { CreateServiceBody } from "./schemas/create-service-schemas.js";

export async function createServiceController(
  request: FastifyRequest<{ Body: CreateServiceBody }>,
  reply: FastifyReply,
) {
  const createServiceUseCase = makeCreateService();

  const { name, price, durationMinutes } = request.body;

  const { service } = await createServiceUseCase.execute({
    name,
    price,
    durationMinutes,
  });

  return reply.status(201).send({
    service: ServicePresenter.toHTTP(service),
  });
}
