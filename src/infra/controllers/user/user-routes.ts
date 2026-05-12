import { FastifyTypedInstance } from "@/@types/types.js";
import { authenticateUserController } from "./authenticate-user-controller.js";
import { registerUserController } from "./register-user-controller.js";
import {
  authenticateUserBodySchema,
  authenticateUserResponseSchemas,
} from "./schemas/authenticate-user-schemas.js";
import { registerUserBodySchema, registerUserResponses } from "./schemas/register-user-schemas.js";

export function userRoutes(app: FastifyTypedInstance) {
  app.post(
    "/user",
    {
      schema: {
        description: "Create User.",
        tags: ["users"],
        body: registerUserBodySchema,
        response: registerUserResponses,
      },
    },
    registerUserController,
  );

  app.post(
    "/login",
    {
      schema: {
        description: "Authenticate user and get jwt token.",
        tags: ["users"],
        body: authenticateUserBodySchema,
        response: authenticateUserResponseSchemas,
      },
    },
    authenticateUserController,
  );
}
