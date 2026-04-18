import { randomUUID } from "node:crypto";
import { BcryptHasher } from "@/repositories/bcrypt-hasher.js";
import { User, UsersRepository } from "@/repositories/users-repository.js";
import { Email } from "@/value-objects/email.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";
import { InvalidFormatNameError } from "./errors/invalid-format-name-error.js";

export type RegisterUseCaseRequest = {
  name: string;
  email: string;
  password: string;
};

export type RegisterUseCaseResponse = {
  user: User;
};

export class RegisterUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private bcryptHasher: BcryptHasher,
  ) {}

  async execute({
    name,
    email,
    password,
  }: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
    const emailAlreadyExists = await this.usersRepository.findByEmail(email);

    if (emailAlreadyExists) {
      throw new EmailAlreadyExistsError(email);
    }

    if (!name || name.trim().length < 4) {
      throw new InvalidFormatNameError();
    }

    const passwordHash = await this.bcryptHasher.hash(password);

    const user: User = {
      id: randomUUID(),
      name,
      role: "CUSTOMER",
      email: new Email(email),
      passwordHash,
    };

    await this.usersRepository.create(user);

    return {
      user,
    };
  }
}
