import { AppError } from "@/app-error.js";

export class InvalidCredentials extends AppError {
  constructor() {
    super("Invalid credentials.", 401, "INVALID_CREDENTIALS");
  }
}
