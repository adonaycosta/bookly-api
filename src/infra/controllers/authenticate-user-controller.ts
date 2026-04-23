import { FastifyReply, FastifyRequest } from "fastify";
import { makeAuthenticateUseCase } from "@/use-cases/factories/make-authenticate.js";
import { InvalidCredentials } from "@/use-cases/user/errors/invalid-credentials-error.js";
import { AuthenticateUserBody } from "./schemas/authenticate-user-schemas.js";

export async function authenticateUserController(
  request: FastifyRequest<{ Body: AuthenticateUserBody }>,
  reply: FastifyReply,
) {
  try {
    const { email, password } = request.body;
    const authenticateUseCase = makeAuthenticateUseCase();

    const { token } = await authenticateUseCase.execute({
      email,
      password,
    });

    return reply.status(200).send({
      token,
    });
  } catch (error) {
    if (error instanceof InvalidCredentials) {
      return reply.status(401).send({
        error: "INVALID_CREDENTIALS",
        message: error.message,
      });
    }

    return reply.status(500).send({
      error: "INTERNAL_SERVER_ERROR",
      message: "Unexpected error",
    });
  }
}
