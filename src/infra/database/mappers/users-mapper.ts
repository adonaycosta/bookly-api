import { Prisma, User as PrismaUser } from "@prisma/client";
import { CreateUserData, User as DomainUser } from "@/repositories/users-repository.js";
import { Email } from "@/value-objects/email.js";

export class UsersMapper {
  static toPrisma(user: CreateUserData): Prisma.UserUncheckedCreateInput {
    return {
      id: user.id,
      name: user.name,
      email: user.email.getValue(),
      password_hash: user.passwordHash,
      role: user.role,
    };
  }

  static toDomain(user: PrismaUser): DomainUser {
    return {
      id: user.id,
      name: user.name,
      email: new Email(user.email),
      passwordHash: user.password_hash,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}
