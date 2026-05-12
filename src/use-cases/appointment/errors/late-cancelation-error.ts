import { AppError } from "@/app-error.js";

export class LateCancellationError extends AppError {
  constructor() {
    super(
      "Appointments can only be cancelled at least 2 hours in advance.",
      422,
      "LATE_CANCELLATION",
    );
  }
}
