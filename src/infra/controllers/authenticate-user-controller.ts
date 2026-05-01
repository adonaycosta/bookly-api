import { FastifyReply, FastifyRequest } from "fastify";
import { makeAuthenticateUseCase } from "@/use-cases/factories/make-authenticate.js";
import { AuthenticateUserBody } from "./schemas/authenticate-user-schemas.js";

export async function authenticateUserController(
  request: FastifyRequest<{ Body: AuthenticateUserBody }>,
  reply: FastifyReply,
) {
  const { email, password } = request.body;
  const authenticateUseCase = makeAuthenticateUseCase();

  const { token } = await authenticateUseCase.execute({
    email,
    password,
  });

  return reply.status(200).send({
    token,
  });
}
