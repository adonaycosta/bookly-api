import { z } from "zod";

export const deactivateServiceParamsSchema = z.object({
  id: z.string(),
});

export type DeactivateServiceParams = z.infer<typeof deactivateServiceParamsSchema>;

export const serviceNotFoundErrorSchema = z.object({
  error: z.literal("SERVICE_NOT_FOUND"),
  message: z.string(),
});

export const forbiddenErrorSchema = z.object({
  error: z.literal("FORBIDDEN"),
  message: z.string(),
});

export const unauthorizedErrorSchema = z.object({
  error: z.literal("UNAUTHORIZED"),
  message: z.string(),
});

export const deactivateServiceResponses = {
  204: z.void(),
  401: unauthorizedErrorSchema,
  403: forbiddenErrorSchema,
  404: serviceNotFoundErrorSchema,
};
