import { AppError } from "@/app-error.js";

export class InvalidFormatPasswordError extends AppError {
  constructor() {
    super("Password must be then 7 characters.", 400, "VALIDATION_ERROR");
  }
}
