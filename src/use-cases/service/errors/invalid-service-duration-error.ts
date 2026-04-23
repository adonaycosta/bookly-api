export class InvalidServiceDurationError extends Error {
  constructor() {
    super("Service duration must be at least 15 minutes.");
  }
}
