import { makeUser } from "tests/factories/make-user.js";
import { FakeEncrypter } from "tests/repositories/cryptography/fake-encrypt.js";
import { FakeHasher } from "tests/repositories/cryptography/fake-hasher.js";
import { InMemoryUsersRepository } from "tests/repositories/in-memory-users-repositoy.js";
import { Email } from "@/value-objects/email.js";
import { AuthenticateUseCase } from "./authenticate.js";
import { InvalidCredentials } from "./errors/invalid-credentials-error.js";

describe("Authenticate User Use Case", () => {
  let usersRepository: InMemoryUsersRepository;
  let fakeHasher: FakeHasher;
  let fakeJwtEncrypter: FakeEncrypter;
  let sut: AuthenticateUseCase;

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    fakeHasher = new FakeHasher();
    fakeJwtEncrypter = new FakeEncrypter();
    sut = new AuthenticateUseCase(usersRepository, fakeHasher, fakeJwtEncrypter);
  });

  it("Should be able to authenticate user.", async () => {
    const user = await makeUser({
      email: new Email("test@email.com"),
      passwordHash: "1234567-hashed",
    });

    usersRepository.create(user);

    const result = await sut.execute({
      email: "test@email.com",
      password: "1234567",
    });

    // FakeEncrypter returns the token as a string, so we parse it to inspect the original payload.
    const payload = JSON.parse(result.token);

    expect(payload).toEqual({
      sub: user.id,
      role: "CUSTOMER",
    });
  });

  it.each([
    ["wrong email", { email: "wrong@email.com" }],
    ["wrong password", { password: "wrong-password" }],
  ])("Should not be able to authenticate with %s", async (_, invalidCredentials) => {
    await expect(() =>
      sut.execute({
        email: "test@email.com",
        password: "1234567",
        ...invalidCredentials,
      }),
    ).rejects.toBeInstanceOf(InvalidCredentials);
  });
});
