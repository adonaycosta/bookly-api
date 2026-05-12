import { FakeHasher } from "tests/repositories/cryptography/fake-hasher.js";
import { InMemoryUsersRepository } from "tests/repositories/in-memory-users-repository.js";
import { InvalidFormatEmailError } from "@/value-objects/invalid-format-error.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";
import { InvalidFormatNameError } from "./errors/invalid-format-name-error.js";
import { InvalidFormatPasswordError } from "./errors/invalid-format-password-error.js";
import { RegisterUseCase } from "./register.js";

describe("Register User Use Case", () => {
  let usersRepository: InMemoryUsersRepository;
  let fakeHasher: FakeHasher;
  let sut: RegisterUseCase;

  beforeEach(() => {
    fakeHasher = new FakeHasher();
    usersRepository = new InMemoryUsersRepository();
    sut = new RegisterUseCase(usersRepository, fakeHasher);
  });

  it("Should be able to register new user.", async () => {
    const result = await sut.execute({
      name: "John Doe",
      email: "test@email.com",
      password: "1234567",
    });

    expect(result.user.id).toBeDefined();
    expect(usersRepository.items[0]).toMatchObject({
      id: expect.any(String),
      name: "John Doe",
      role: "CUSTOMER",
    });
    expect(usersRepository.items[0].email.getValue()).toBe("test@email.com");
  });

  it("Should be able to hash password when register user.", async () => {
    const result = await sut.execute({
      name: "John Doe",
      email: "test@email.com",
      password: "1234567",
    });

    expect(result.user.passwordHash).toBe("1234567-hashed");
  });

  it.each([
    ["email.com", { email: "email.com" }],
    ["@email.com", { email: "@email.com" }],
    ["john@", { email: "john@" }],
    ["john@email", { email: "john@email" }],
    ["john@email.", { email: "john@email." }],
  ])("Should not accept invalid email format: %s", async (_, invalidFormatEmails) => {
    await expect(() =>
      sut.execute({
        name: "John Doe",
        password: "1234567",
        ...invalidFormatEmails,
      }),
    ).rejects.toBeInstanceOf(InvalidFormatEmailError);

    expect(usersRepository.items).toHaveLength(0);
  });

  it("Should not be able to register twice with same email.", async () => {
    await sut.execute({
      name: "John Doe",
      email: "test@email.com",
      password: "1234567",
    });

    await expect(() =>
      sut.execute({
        name: "John Doe",
        email: "test@email.com",
        password: "1234567",
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyExistsError);

    expect(usersRepository.items).toHaveLength(1);
  });

  it("Should not be able to register with password less 7 characters", async () => {
    await expect(() =>
      sut.execute({
        name: "John Doe",
        email: "test@email.com",
        password: "1237",
      }),
    ).rejects.toBeInstanceOf(InvalidFormatPasswordError);

    expect(usersRepository.items).toHaveLength(0);
  });

  it.each([
    ["empty name.", { name: "         " }],
    ["name less 4 characters.", { name: "txt" }],
  ])("Should not be able to register user with %s", async (_, invalidFormatNames) => {
    await expect(() =>
      sut.execute({
        email: "test@email.com",
        password: "1234567",
        ...invalidFormatNames,
      }),
    ).rejects.toBeInstanceOf(InvalidFormatNameError);

    expect(usersRepository.items).toHaveLength(0);
  });
});
