import { AppError } from "@/app-error.js";

export class ForbiddenError extends AppError {
  constructor() {
    super("You do not have permission to perform this action.", 403, "FORBIDDEN");
  }
}
