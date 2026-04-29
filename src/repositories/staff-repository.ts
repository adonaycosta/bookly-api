import { User } from "./users-repository.js";

export interface StaffRepository {
  findById(id: string): Promise<User | null>;
}
