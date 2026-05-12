import { AppError } from "@/app-error.js";

export class AppointmentInPastError extends AppError {
  constructor() {
    super("Not allow scheduling in the past..", 422, "APPOINTMENT_IN_PAST_ERROR");
  }
}
