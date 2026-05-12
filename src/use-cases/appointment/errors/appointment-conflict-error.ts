import { AppError } from "@/app-error.js";

export class AppointmentConflictError extends AppError {
  constructor() {
    super("This time slot is already booked.", 422, "APPOINTMENT_CONFLICT");
  }
}
