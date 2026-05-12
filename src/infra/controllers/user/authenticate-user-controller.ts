import { FastifyReply, FastifyRequest } from "fastify";
import { makeAuthenticateUseCase } from "@/use-cases/factories/user/make-authenticate.js";
import { AuthenticateUserBody } from "./schemas/authenticate-user-schemas.js";

export async function authenticateUserController(
  request: FastifyRequest<{ Body: AuthenticateUserBody }>,
  reply: FastifyReply,
) {
  const { email, password } = request.body;
  const authenticateUseCase = makeAuthenticateUseCase();

  const { userId, role } = await authenticateUseCase.execute({
    email,
    password,
  });

  const token = await reply.jwtSign(
    { role },
    {
      sub: userId,
      expiresIn: "1d",
    },
  );

  return reply.status(200).send({
    token,
  });
}
