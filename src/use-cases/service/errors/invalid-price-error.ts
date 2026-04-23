export class InvalidServicePriceError extends Error {
  constructor() {
    super("Service price must be greater than zero.");
  }
}
