import { FastifyReply, FastifyRequest } from "fastify";
import { makeDeactivateService } from "@/use-cases/factories/service/make-deactivate-service.js";
import { DeactivateServiceParams } from "./schemas/deactivate-service-schemas.js";

export async function deactivateServiceController(
  request: FastifyRequest<{ Params: DeactivateServiceParams }>,
  reply: FastifyReply,
) {
  const deactivateServiceUseCase = makeDeactivateService();

  const { id } = request.params;

  await deactivateServiceUseCase.execute({ id });

  return reply.status(204).send();
}
