import { z } from "zod";

// Request
export const registerUserBodySchema = z.object({
  name: z.string().trim().min(4),
  password: z.string().min(7),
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
  statusCode: z.number(),
  code: z.string(),
  error: z.string(),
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
  409: emailAlreadyExistsSchema,
  500: internalServerError,
};
