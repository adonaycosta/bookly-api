type FastifyValidationError = {
  validation: unknown;
  message: string;
  statusCode?: number;
};

export function isFastifyValidationError(error: unknown): error is FastifyValidationError {
  return typeof error === "object" && error !== null && "validation" in error;
}
