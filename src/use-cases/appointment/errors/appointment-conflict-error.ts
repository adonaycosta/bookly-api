export class AppointmentConflictError extends Error {
  constructor() {
    super("This time slot is already booked.");
  }
}
