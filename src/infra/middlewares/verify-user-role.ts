import { FastifyReply, FastifyRequest } from "fastify";

export type Role = "ADMIN" | "STAFF" | "CUSTOMER";

export function verifyUserRole(...roles: Role[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { role } = request.user;

    if (!roles.includes(role)) {
      return reply.status(403).send({
        error: "FORBIDDEN",
        message: "You do not have permission to perform this action.",
      });
    }
  };
}
