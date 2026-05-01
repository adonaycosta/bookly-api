import { CreateUserData, UsersRepository } from "@/repositories/users-repository.js";
import { UsersMapper } from "../mappers/users-mapper.js";
import { prisma } from "../prisma.js";

export class PrismaUsersRepository implements UsersRepository {
  async create(user: CreateUserData) {
    const data = UsersMapper.toPrisma(user);

    const newUser = await prisma.user.create({
      data,
    });

    return UsersMapper.toDomain(newUser);
  }

  async findByEmail(email: string) {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return null;
    }

    return UsersMapper.toDomain(user);
  }

  async findById(id: string) {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      return null;
    }

    return UsersMapper.toDomain(user);
  }
}
