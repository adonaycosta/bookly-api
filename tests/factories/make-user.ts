import { randomUUID } from "crypto";
import { User } from "@/repositories/users-repository.js";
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
