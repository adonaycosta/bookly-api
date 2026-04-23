import { BcryptHasher } from "@/infra/cryptography/bcrypt-hasher.js";
import { JwtEncrypter } from "@/infra/cryptography/jwt-encrypter.js";
import { PrismaUsersRepository } from "@/infra/database/prisma/prisma-users-repository.js";
import { AuthenticateUseCase } from "../user/authenticate.js";

export function makeAuthenticateUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const bcryptHasher = new BcryptHasher();
  const jwtEncrypter = new JwtEncrypter();

  const authenticateUseCase = new AuthenticateUseCase(usersRepository, bcryptHasher, jwtEncrypter);

  return authenticateUseCase;
}
