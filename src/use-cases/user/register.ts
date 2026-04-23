import { randomUUID } from "node:crypto";
import { FakeHasher } from "tests/repositories/cryptography/fake-hasher.js";
import { CreateUserData, User, UsersRepository } from "@/repositories/users-repository.js";
import { Email } from "@/value-objects/email.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";
import { InvalidFormatNameError } from "./errors/invalid-format-name-error.js";
import { InvalidFormatPasswordError } from "./errors/invalid-format-password-error.js";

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
    private fakeHasher: FakeHasher,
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

    if (password.trim().length < 7) {
      throw new InvalidFormatPasswordError();
    }

    const passwordHash = await this.fakeHasher.hash(password);

    const userData: CreateUserData = {
      id: randomUUID(),
      name,
      role: "CUSTOMER",
      email: new Email(email),
      passwordHash,
    };

    const user = await this.usersRepository.create(userData);

    return {
      user,
    };
  }
}
