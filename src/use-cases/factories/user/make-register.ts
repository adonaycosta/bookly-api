import { BcryptHasher } from "@/infra/cryptography/bcrypt-hasher.js";
import { PrismaUsersRepository } from "@/infra/database/prisma/prisma-users-repository.js";
import { RegisterUseCase } from "@/use-cases/user/register.js";

export function makeRegisterUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const bcryptHasher = new BcryptHasher();
  const registerUseCase = new RegisterUseCase(usersRepository, bcryptHasher);

  return registerUseCase;
}
