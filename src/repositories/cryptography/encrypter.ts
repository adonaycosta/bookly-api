import { Role } from "../users-repository.js";

export type JwtPayload = {
  id: string;
  role: Role;
};

export interface Encrypter {
  encrypt(payload: Record<string, unknown>): Promise<string>;
}
