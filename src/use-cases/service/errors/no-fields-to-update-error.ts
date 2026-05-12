import { AppError } from "@/app-error.js";

export class NoFieldsToUpdateError extends AppError {
  constructor() {
    super("At least one field must be provided for update.", 422, "NO_FIELDS_TO_UPDATE");
  }
}
