export class StaffMemberNotFoundError extends Error {
  constructor() {
    super("Staff Member not found.");
  }
}
