export class InactiveServiceError extends Error {
  constructor() {
    super("This service is inactive.");
  }
}
