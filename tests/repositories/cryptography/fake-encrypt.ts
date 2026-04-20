import { Encrypter } from "@/repositories/cryptography/encrypter.js";

export class FakeEncrypter implements Encrypter {
  async encrypt(payload: Record<string, unknown>) {
    return JSON.stringify(payload);
  }
}
