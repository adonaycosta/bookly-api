export class AppointmentCannotBeCancelledError extends Error {
  constructor() {
    super("This appointment cannot be cancelled in its current status.");
  }
}
