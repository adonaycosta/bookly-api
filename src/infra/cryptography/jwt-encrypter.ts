import jwt from "jsonwebtoken";
import { env } from "@/env/index.js";
import { Encrypter } from "@/repositories/cryptography/encrypter.js";

export class JwtEncrypter implements Encrypter {
  async encrypt(payload: Record<string, unknown>): Promise<string> {
    const token = jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return token;
  }
}
