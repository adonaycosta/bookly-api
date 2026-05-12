import { AppError } from "@/app-error.js";

export class AppointmentNotFoundError extends AppError {
  constructor() {
    super("Appointment not found.", 404, "APPOINTMENT_NOT_FOUND");
  }
}
