import { Email } from "@/value-objects/email.js";

export type Role = "ADMIN" | "STAFF" | "CUSTOMER";

export type User = {
  id: string;
  name: string;
  email: Email;
  passwordHash: string;
  role: Role;
  createdAt: Date;
};

export type CreateUserData = {
  id: string;
  name: string;
  email: Email;
  passwordHash: string;
  role: Role;
};

export interface UsersRepository {
  create(user: CreateUserData): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
