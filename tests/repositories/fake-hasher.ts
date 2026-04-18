import { BcryptHasher } from "@/repositories/bcrypt-hasher.js";

export class FakeHasher implements BcryptHasher {
  async hash(plain: string) {
    return plain.concat("-hashed");
  }
}
