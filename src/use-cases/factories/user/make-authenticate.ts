import { BcryptHasher } from "@/infra/cryptography/bcrypt-hasher.js";
import { PrismaUsersRepository } from "@/infra/database/prisma/prisma-users-repository.js";
import { AuthenticateUseCase } from "@/use-cases/user/authenticate.js";

export function makeAuthenticateUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const bcryptHasher = new BcryptHasher();

  const authenticateUseCase = new AuthenticateUseCase(usersRepository, bcryptHasher);

  return authenticateUseCase;
}
