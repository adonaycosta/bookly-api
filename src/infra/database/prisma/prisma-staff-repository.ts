import { StaffRepository } from "@/repositories/staff-repository.js";
import { User } from "@/repositories/users-repository.js";
import { UsersMapper } from "../mappers/users-mapper.js";
import { prisma } from "../prisma.js";

export class PrismaStaffRepository implements StaffRepository {
  async findById(id: string): Promise<User | null> {
    const staffMember = await prisma.user.findFirst({
      where: {
        id,
        role: "STAFF",
      },
    });

    if (!staffMember) {
      return null;
    }

    return UsersMapper.toDomain(staffMember);
  }
}
