import { AppError } from "@/app-error.js";

export class InvalidServiceNameError extends AppError {
  constructor() {
    super("Service name must be have 5 characters", 422, "INVALID_SERVICE_NAME");
  }
}
