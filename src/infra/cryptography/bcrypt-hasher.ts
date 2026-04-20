import { compare, hash } from "bcrypt";
import { Hasher } from "@/repositories/cryptography/hasher.js";

export class BcryptHasher implements Hasher {
  async hash(plain: string) {
    return await hash(plain, 8);
  }

  async compare(plain: string, hash: string) {
    return await compare(plain, hash);
  }
}
