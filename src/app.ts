import { fastifySwagger } from "@fastify/swagger";
import scalar from "@scalar/fastify-api-reference";
import { fastify } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { userRoutes } from "./infra/controllers/routes.js";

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

app.register(userRoutes);
