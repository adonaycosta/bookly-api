import { AppError } from "@/app-error.js";

export class EmailAlreadyExistsError extends AppError {
  constructor(email: string) {
    super(`E-mail: ${email} already in use.`, 409, "EMAIL_ALREADY_EXISTS");
  }
}
