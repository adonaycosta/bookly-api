import { FakeHasher } from "tests/repositories/cryptography/fake-hasher.js";
import { Role, UsersRepository } from "@/repositories/users-repository.js";
import { InvalidCredentials } from "./errors/invalid-credentials-error.js";

export type AuthenticateUseCaseRequest = {
  email: string;
  password: string;
};
export type AuthenticateUseCaseResponse = {
  userId: string;
  role: Role;
};

export class AuthenticateUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private fakeHasher: FakeHasher,
  ) {}

  async execute({
    email,
    password,
  }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new InvalidCredentials();
    }

    const isPasswordMatch = await this.fakeHasher.compare(password, user.passwordHash);

    if (!isPasswordMatch) {
      throw new InvalidCredentials();
    }

    return {
      userId: user.id,
      role: user.role,
    };
  }
}
