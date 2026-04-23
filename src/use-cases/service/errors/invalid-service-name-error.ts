export class InvalidServiceNameError extends Error {
  constructor() {
    super("Service name must be have 5 characters");
  }
}
