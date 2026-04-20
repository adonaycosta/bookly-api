export class InvalidFormatPasswordError extends Error {
  constructor() {
    super("Password must be then 7 characters.");
  }
}
