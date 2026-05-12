import { AppError } from "@/app-error.js";

export class StaffMemberNotFoundError extends AppError {
  constructor() {
    super("Staff Member not found.", 404, "STAFF_MEMBER_NOT_FOUND");
  }
}
