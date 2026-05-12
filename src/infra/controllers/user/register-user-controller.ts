import { FastifyReply, FastifyRequest } from "fastify";
import { makeRegisterUseCase } from "@/use-cases/factories/user/make-register.js";
import { UserPresenter } from "../../presenters/user-presenter.js";
import { RegisterUserBody } from "./schemas/register-user-schemas.js";

export async function registerUserController(
  request: FastifyRequest<{ Body: RegisterUserBody }>,
  reply: FastifyReply,
) {
  const registerUseCase = makeRegisterUseCase();
  const { name, email, password } = request.body;

  const { user } = await registerUseCase.execute({
    name,
    email,
    password,
  });

  return reply.status(201).send({
    user: UserPresenter.toHTTP(user),
  });
}
