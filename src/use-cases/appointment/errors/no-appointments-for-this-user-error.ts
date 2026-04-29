export class NoAppointmentsForThisUserError extends Error {
  constructor() {
    super("No appointments were found for this user.");
  }
}
