import { AppError } from "@/app-error.js";

export class InvalidServiceDurationError extends AppError {
  constructor() {
    super("Service duration must be at least 15 minutes.", 422, "INVALID_SERVICE_DURATION");
  }
}
