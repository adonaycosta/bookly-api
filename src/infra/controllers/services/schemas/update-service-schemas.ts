import { z } from "zod";

export const updateServiceBodySchema = z.object({
  name: z.string().trim().min(1).optional(),
  price: z.number().positive().optional(),
  durationMinutes: z.number().int().min(1).optional(),
});

export const updateServiceParamsSchema = z.object({
  id: z.string(),
});

export type UpdateServiceBody = z.infer<typeof updateServiceBodySchema>;
export type UpdateServiceParams = z.infer<typeof updateServiceParamsSchema>;

export const updateServiceSuccessResponse = z.object({
  service: z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    durationMinutes: z.number(),
  }),
});

export const noFieldsToUpdateErrorResponse = z.object({
  error: z.literal("NO_FIELDS_TO_UPDATE"),
  message: z.string(),
});

export const invalidServicePriceSchema = z.object({
  error: z.literal("INVALID_SERVICE_PRICE"),
  message: z.string(),
});

export const invalidServiceDurationSchema = z.object({
  error: z.literal("INVALID_SERVICE_DURATION"),
  message: z.string(),
});

export const invalidServiceNameSchema = z.object({
  error: z.literal("INVALID_SERVICE_NAME"),
  message: z.string(),
});

export const serviceNotFoundError = z.object({
  error: z.literal("SERVICE_NOT_FOUND"),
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

export const forbiddenErrorSchema = z.object({
  error: z.literal("FORBIDDEN"),
  message: z.string(),
});

export const unauthorizedErrorSchema = z.object({
  error: z.literal("UNAUTHORIZED"),
  message: z.string(),
});

export const updateServiceResponses = {
  200: updateServiceSuccessResponse,
  400: validationErrorSchema,
  401: unauthorizedErrorSchema,
  403: forbiddenErrorSchema,
  422: z.union([
    noFieldsToUpdateErrorResponse,
    invalidServiceDurationSchema,
    invalidServicePriceSchema,
    invalidServiceNameSchema,
  ]),
  404: serviceNotFoundError,
  500: internalServerError,
};
