import { randomUUID } from "node:crypto";
import { z } from "zod";
import { FastifyTypedInstance } from "@/types.js";

export type User = {
  id: string;
  name: string;
  email: string;
};

const users: User[] = [];

export async function routes(app: FastifyTypedInstance) {
  app.post(
    "/user",
    {
      schema: {
        description: "Create new user.",
        tags: ["users"],
        body: z.object({
          email: z.email(),
          name: z.string(),
        }),
        response: {
          201: z.null().describe("User created."),
        },
      },
    },
    async (request, reply) => {
      const { email, name } = request.body;

      const user = {
        id: randomUUID(),
        email,
        name,
      };

      users.push(user);

      return reply.status(201).send(null);
    },
  );

  app.get(
    "/user",
    {
      schema: {
        tags: ["users"],
        description: "List users.",
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              email: z.string(),
            }),
          ),
        },
      },
    },
    async (_request, reply) => {
      return reply.status(200).send(users);
    },
  );
}
