import { FastifyReply, FastifyRequest } from "fastify";
import { ServicePresenter } from "@/infra/presenters/service-presenter.js";
import { makeUpdateServicesUseCase } from "@/use-cases/factories/service/make-update-service.js";
import { UpdateServiceBody, UpdateServiceParams } from "./schemas/update-service-schemas.js";

export async function updateServiceController(
  request: FastifyRequest<{ Body: UpdateServiceBody; Params: UpdateServiceParams }>,
  reply: FastifyReply,
) {
  const { id } = request.params;
  const { name, price, durationMinutes } = request.body;

  const updateServiceUseCase = makeUpdateServicesUseCase();

  const { updatedService } = await updateServiceUseCase.execute({
    id,
    name,
    price,
    durationMinutes,
  });

  return reply.status(200).send({
    service: ServicePresenter.toHTTP(updatedService),
  });
}
