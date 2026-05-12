import { AppError } from "@/app-error.js";

export class InvalidServicePriceError extends AppError {
  constructor() {
    super("Service price must be greater than zero.", 422, "INVALID_SERVICE_PRICE");
  }
}
