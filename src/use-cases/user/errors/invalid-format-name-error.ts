import { AppError } from "@/app-error.js";

export class InvalidFormatNameError extends AppError {
  constructor() {
    super("Name must be then 4 characters.", 400, "VALIDATION_ERROR");
  }
}
