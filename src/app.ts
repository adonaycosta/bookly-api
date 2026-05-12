import fastifyJwt from "@fastify/jwt";
import { fastifySwagger } from "@fastify/swagger";
import scalar from "@scalar/fastify-api-reference";
import { fastify } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { isFastifyValidationError } from "./@types/fastify-type-error.js";
import { AppError } from "./app-error.js";
import { env } from "./env/index.js";
import { appointmentsRoutes } from "./infra/controllers/appointments/appointments-routes.js";
import { serviceRoutes } from "./infra/controllers/services/services-routes.js";
import { userRoutes } from "./infra/controllers/user/user-routes.js";

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Bookly API",
      version: "1.0.0",
    },
  },
  transform: jsonSchemaTransform,
});

app.register(scalar, {
  routePrefix: "/docs",
});

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
});

app.setErrorHandler((error, _request, reply) => {
  if (isFastifyValidationError(error)) {
    return reply.status(400).send({
      error: "VALIDATION_ERROR",
      message: error.message,
    });
  }

  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      error: error.code,
      message: error.message,
    });
  }

  console.error(error);

  return reply.status(500).send({
    error: "INTERNAL_SERVER_ERROR",
    message: "Unexpected error.",
  });
});

app.register(userRoutes);
app.register(serviceRoutes);
app.register(appointmentsRoutes);
