import { FastifyInstance } from "fastify";
import { Role } from "@/repositories/users-repository.js";
import { makeAndPersistUser } from "./make-user.js";

export async function makeAuthenticatedUser(app: FastifyInstance, role?: Role) {
  const { user } = await makeAndPersistUser({
    role,
  });

  const token = app.jwt.sign(
    {
      role: user.role,
    },
    {
      sub: user.id,
    },
  );

  return {
    user,
    token,
  };
}
