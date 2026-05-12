import { AppError } from "@/app-error.js";

export class AppointmentCannotBeCancelledError extends AppError {
  constructor() {
    super("This appointment cannot be cancelled in its current status.", 422, "INVALID_STATUS");
  }
}
