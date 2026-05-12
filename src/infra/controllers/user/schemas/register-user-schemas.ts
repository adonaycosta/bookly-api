import { z } from "zod";

// Request
export const registerUserBodySchema = z.object({
  name: z.string().trim().min(1),
  password: z.string().min(1),
  email: z.email(),
});

export type RegisterUserBody = z.infer<typeof registerUserBodySchema>;

//Responses
export const successUserSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
  }),
});

export const validationErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
});

export const validationNameErrorSchema = z.object({
  error: z.literal("INVALID_NAME_FORMAT"),
  message: z.string(),
});

export const validationPasswordErrorSchema = z.object({
  error: z.literal("INVALID_PASSWORD_FORMAT"),
  message: z.string(),
});

export const emailAlreadyExistsSchema = z.object({
  error: z.literal("EMAIL_ALREADY_EXISTS"),
  message: z.string(),
});

export const internalServerError = z.object({
  error: z.literal("INTERNAL_SERVER_ERROR"),
  message: z.string(),
});

export const registerUserResponses = {
  201: successUserSchema,
  400: validationErrorSchema,
  422: z.union([validationNameErrorSchema, validationPasswordErrorSchema]),
  409: emailAlreadyExistsSchema,
  500: internalServerError,
};
