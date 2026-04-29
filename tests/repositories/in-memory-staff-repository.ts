import { StaffRepository } from "@/repositories/staff-repository.js";
import { User } from "@/repositories/users-repository.js";

export class InMemoryStaffRepository implements StaffRepository {
  constructor(public items: User[] = []) {}

  async findById(id: string) {
    const staff = this.items.find((item) => item.id === id && item.role === "STAFF");

    if (!staff) {
      return null;
    }

    return staff;
  }
}
