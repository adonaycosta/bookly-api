import z from "zod";

//Request Body
export const createServiceBodySchema = z.object({
  name: z.string().trim().min(1),
  price: z.number(),
  durationMinutes: z.number().int(),
});

export type CreateServiceBody = z.infer<typeof createServiceBodySchema>;

// Response

export const successCreateServiceSchema = z.object({
  service: z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    durationMinutes: z.number(),
  }),
});

export const validationErrorSchema = z.object({
  error: z.string(),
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

export const internalServerError = z.object({
  error: z.literal("INTERNAL_SERVER_ERROR"),
  message: z.string(),
});

export const unauthorizedErrorSchema = z.object({
  error: z.literal("UNAUTHORIZED"),
  message: z.string(),
});

export const createServiceResponses = {
  201: successCreateServiceSchema,
  400: validationErrorSchema,
  401: unauthorizedErrorSchema,
  422: z.union([invalidServicePriceSchema, invalidServiceNameSchema, invalidServiceDurationSchema]),
  500: internalServerError,
};
