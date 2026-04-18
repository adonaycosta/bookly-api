import { InvalidFormatEmailError } from "./invalid-format-error.js";

export class Email {
  private value: string;

  getValue() {
    return this.value;
  }

  constructor(value: string) {
    const normalize = value.trim().toLowerCase();

    if (!this.validate(normalize)) {
      throw new InvalidFormatEmailError();
    }

    this.value = value;
  }

  private validate(value: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(value);
  }
}
