import { FastifyReply, FastifyRequest } from "fastify";
import { makeRegisterUseCase } from "@/use-cases/factories/make-register.js";
import { EmailAlreadyExistsError } from "@/use-cases/user/errors/email-already-exists-error.js";
import { UserPresenter } from "./presenters/user-presenter.js";
import { RegisterUserBody } from "./schemas/register-user-schemas.js";

export async function registerUserController(
  request: FastifyRequest<{ Body: RegisterUserBody }>,
  reply: FastifyReply,
) {
  const registerUseCase = makeRegisterUseCase();

  try {
    const { name, email, password } = request.body;

    const { user } = await registerUseCase.execute({
      name,
      email,
      password,
    });

    return reply.status(201).send({
      user: UserPresenter.toHTTP(user),
    });
  } catch (error) {
    if (error instanceof EmailAlreadyExistsError) {
      return reply.status(409).send({
        error: "EMAIL_ALREADY_EXISTS",
        message: error.message,
      });
    }

    return reply.status(500).send({
      error: "INTERNAL_SERVER_ERROR",
      message: "Unexpected error",
    });
  }
}
