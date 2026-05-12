import { FastifyInstance } from "fastify";
import { Encrypter } from "@/repositories/cryptography/encrypter.js";

export class FastifyJwtEncrypter implements Encrypter {
  constructor(private app: FastifyInstance) {}

  async encrypt(payload: Record<string, unknown>): Promise<string> {
    return this.app.jwt.sign(payload, {
      expiresIn: "1d",
    });
  }
}
