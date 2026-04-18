import { Email } from "@/value-objects/email.js";

export type Role = "ADMIN" | "STAFF" | "CUSTOMER";

export type User = {
  id: string;
  name: string;
  email: Email;
  passwordHash: string;
  role: Role;
};

export interface UsersRepository {
  create(user: User): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
}
