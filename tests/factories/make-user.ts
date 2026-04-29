import { faker } from "@faker-js/faker";
import { hash } from "bcrypt";
import { randomUUID } from "crypto";
import { prisma } from "@/infra/database/prisma.js";
import { Role, User } from "@/repositories/users-repository.js";
import { Email } from "@/value-objects/email.js";

export async function makeUser(overrides?: Partial<User>): Promise<User> {
  return {
    id: randomUUID(),
    name: faker.person.fullName(),
    role: "CUSTOMER",
    email: new Email(faker.internet.email()),
    passwordHash: faker.internet.password(),
    createdAt: new Date(),
    ...overrides,
  };
}

export async function makeAndPersistUser(
  overrides?: Partial<{
    id: string;
    name: string;
    email: string;
    password: string;
    role: Role;
  }>,
) {
  const password = overrides?.password ?? "1234567";

  const passwordHash = await hash(password, 8);

  const user = await prisma.user.create({
    data: {
      id: overrides?.id ?? randomUUID(),
      name: overrides?.name ?? faker.person.fullName(),
      email: overrides?.email ?? faker.internet.email(),
      password_hash: passwordHash,
      role: overrides?.role ?? "CUSTOMER",
    },
  });

  return {
    user,
  };
}
