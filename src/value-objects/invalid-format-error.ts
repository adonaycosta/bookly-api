export class InvalidFormatEmailError extends Error {
  constructor() {
    super("Please provide a valid e-mail.");
  }
}
