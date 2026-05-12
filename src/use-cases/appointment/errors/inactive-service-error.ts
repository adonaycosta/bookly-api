import { AppError } from "@/app-error.js";

export class InactiveServiceError extends AppError {
  constructor() {
    super("This service is inactive.", 422, "INACTIVE_SERVICE");
  }
}
