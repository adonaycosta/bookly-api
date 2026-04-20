import { Hasher } from "@/repositories/cryptography/hasher.js";

export class FakeHasher implements Hasher {
  async compare(plain: string, hash: string) {
    return plain.concat("-hashed") === hash;
  }

  async hash(plain: string) {
    return plain.concat("-hashed");
  }
}
