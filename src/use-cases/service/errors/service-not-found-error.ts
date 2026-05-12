import { AppError } from "@/app-error.js";

export class ServiceNotFoundError extends AppError {
  constructor() {
    super("Service not found.", 404, "SERVICE_NOT_FOUND");
  }
}
