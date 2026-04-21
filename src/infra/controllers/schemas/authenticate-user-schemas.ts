import { z } from "zod";

// Request Body
export const authenticateUserBodySchema = z.object({
  email: z.email(),
  password: z.string().trim().min(7),
});

export type AuthenticateUserBody = z.infer<typeof authenticateUserBodySchema>;

//Responses
export const successAuthenticateSchema = z.object({
  token: z.string(),
});

export const internalServerError = z.object({
  error: z.literal("INTERNAL_SERVER_ERROR"),
  message: z.string(),
});

export const unauthorizedError = z.object({
  error: z.literal("INVALID_CREDENTIALS"),
  message: z.string(),
});

export const validationErrorSchema = z.object({
  statusCode: z.number(),
  code: z.string(),
  error: z.string(),
  message: z.string(),
});

export const authenticateUserResponseSchemas = {
  200: successAuthenticateSchema,
  400: validationErrorSchema,
  401: unauthorizedError,
  500: internalServerError,
};
