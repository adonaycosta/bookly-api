import { hash } from "bcrypt";
import { randomUUID } from "crypto";
import { prisma } from "@/infra/database/prisma.js";
import { Role, User } from "@/repositories/users-repository.js";
import { Email } from "@/value-objects/email.js";

export function makeUser(overrides?: Partial<User>): User {
  return {
    id: randomUUID(),
    name: "John Doe",
    role: "CUSTOMER",
    email: new Email("test@email.com"),
    passwordHash: "1234567-hashed",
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
      name: overrides?.name ?? "John Doe",
      email: overrides?.email ?? "john@email.com",
      password_hash: passwordHash,
      role: overrides?.role ?? "CUSTOMER",
    },
  });

  return {
    user,
  };
}
