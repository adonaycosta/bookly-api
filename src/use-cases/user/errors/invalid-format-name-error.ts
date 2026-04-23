export class InvalidFormatNameError extends Error {
  constructor() {
    super("Name must be then 4 characters.");
  }
}
