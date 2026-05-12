import { z } from "zod";

export const listServiceQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
});

export type ListServiceQueryParams = z.infer<typeof listServiceQuerySchema>;

export const serviceSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  durationMinutes: z.number(),
});

export const listServiceResponseSchema = z.object({
  services: z.array(serviceSchema),
});

export const forbiddenErrorSchema = z.object({
  error: z.literal("FORBIDDEN"),
  message: z.string(),
});

export const unauthorizedErrorSchema = z.object({
  error: z.literal("UNAUTHORIZED"),
  message: z.string(),
});

export const validationErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
});

export const internalServerError = z.object({
  error: z.literal("INTERNAL_SERVER_ERROR"),
  message: z.string(),
});

export const listServicesResponses = {
  200: listServiceResponseSchema,
  400: validationErrorSchema,
  401: unauthorizedErrorSchema,
  403: forbiddenErrorSchema,
  500: internalServerError,
};
