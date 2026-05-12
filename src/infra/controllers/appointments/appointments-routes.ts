import { FastifyTypedInstance } from "@/@types/types.js";
import { verifyJwt } from "@/infra/middlewares/verify-jwt.js";
import { verifyUserRole } from "@/infra/middlewares/verify-user-role.js";
import { cancelAppointmentController } from "./cancel-appointment-controller.js";
import { createAppointmentsController } from "./create-appointment-controller.js";
import { fetchCustomerAppointmentsController } from "./fetch-customer-controller.js";
import { fetchManyAppointmentsController } from "./fetch-many-appointments-controller.js";
import {
  cancelAppointmentParamsSchema,
  cancelAppointmentResponses,
} from "./schemas/cancel-appointment-schemas.js";
import {
  createAppointmentBodySchema,
  createAppointmentsResponses,
} from "./schemas/create-appointment-schemas.js";
import {
  fetchCustomerAppointmentsQuerySchema,
  fetchCustomerAppointmentsResponses,
} from "./schemas/fetch-customer-appointments-schemas.js";
import {
  fetchManyAppointmentsQueryParamsSchema,
  fetchManyAppointmentsResponses,
} from "./schemas/fetch-many-appointments-schemas.js";

export async function appointmentsRoutes(app: FastifyTypedInstance) {
  app.post(
    "/appointments",
    {
      preHandler: [verifyJwt],
      schema: {
        description: "Create appointment",
        tags: ["appointments"],
        body: createAppointmentBodySchema,
        response: createAppointmentsResponses,
      },
    },
    createAppointmentsController,
  );

  app.patch(
    "/appointments/:id/cancel",
    {
      preHandler: [verifyJwt],
      schema: {
        description: "Cancel appointment",
        tags: ["appointments"],
        params: cancelAppointmentParamsSchema,
        response: cancelAppointmentResponses,
      },
    },
    cancelAppointmentController,
  );

  app.get(
    "/appointments",
    {
      preHandler: [verifyJwt, verifyUserRole("ADMIN")],
      schema: {
        description: "Fetch many appointments",
        tags: ["appointments"],
        querystring: fetchManyAppointmentsQueryParamsSchema,
        response: fetchManyAppointmentsResponses,
      },
    },
    fetchManyAppointmentsController,
  );

  app.get(
    "/appointments/me",
    {
      preHandler: [verifyJwt, verifyUserRole("CUSTOMER")],
      schema: {
        description: "Fetch customer appointments",
        tags: ["appointments"],
        querystring: fetchCustomerAppointmentsQuerySchema,
        response: fetchCustomerAppointmentsResponses,
      },
    },
    fetchCustomerAppointmentsController,
  );
}
