import { FastifyTypedInstance } from "@/@types/types.js";
import { verifyJwt } from "@/infra/middlewares/verify-jwt.js";
import { verifyUserRole } from "@/infra/middlewares/verify-user-role.js";
import { createServiceController } from "./create-service-controller.js";
import { deactivateServiceController } from "./deactivate-service-controller.js";
import { listServiceController } from "./list-service-controller.js";
import {
  createServiceBodySchema,
  createServiceResponses,
} from "./schemas/create-service-schemas.js";
import {
  deactivateServiceParamsSchema,
  deactivateServiceResponses,
} from "./schemas/deactivate-service-schemas.js";
import { listServiceQuerySchema, listServicesResponses } from "./schemas/list-service-schemas.js";
import {
  updateServiceBodySchema,
  updateServiceParamsSchema,
  updateServiceResponses,
} from "./schemas/update-service-schemas.js";
import { updateServiceController } from "./update-service-controller.js";

export function serviceRoutes(app: FastifyTypedInstance) {
  app.post(
    "/services",
    {
      preHandler: verifyJwt,
      schema: {
        description: "Create Service",
        tags: ["services"],
        body: createServiceBodySchema,
        response: createServiceResponses,
      },
    },
    createServiceController,
  );

  app.patch(
    "/services/:id/deactivate",
    {
      preHandler: [verifyJwt, verifyUserRole("ADMIN")],
      schema: {
        description: "Deactivate Service",
        tags: ["services"],
        params: deactivateServiceParamsSchema,
        response: deactivateServiceResponses,
      },
    },
    deactivateServiceController,
  );

  app.get(
    "/services",
    {
      preHandler: [verifyJwt],
      schema: {
        description: "List all services available",
        tags: ["services"],
        querystring: listServiceQuerySchema,
        response: listServicesResponses,
      },
    },
    listServiceController,
  );

  app.patch(
    "/services/:id",
    {
      preHandler: [verifyJwt, verifyUserRole("ADMIN")],
      schema: {
        description: "Update service infos",
        tags: ["services"],
        body: updateServiceBodySchema,
        params: updateServiceParamsSchema,
        response: updateServiceResponses,
      },
    },
    updateServiceController,
  );
}
