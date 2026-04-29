export class AppointmentInPastError extends Error {
  constructor() {
    super("Not allow scheduling in the past..");
  }
}
