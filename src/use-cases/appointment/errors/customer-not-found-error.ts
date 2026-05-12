import { AppError } from "@/app-error.js";

export class CustomerNotFoundError extends AppError {
  constructor() {
    super("Customer not found.", 404, "CUSTOMER_NOT_FOUND");
  }
}
