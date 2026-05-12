import { z } from "zod";

export const cancelAppointmentParamsSchema = z.object({
  id: z.string(),
});

export type CancelAppointmentParams = z.infer<typeof cancelAppointmentParamsSchema>;

export const successCancelAppointmentResponse = z.void();

export const appointmentNotFoundErrorSchema = z.object({
  error: z.literal("APPOINTMENT_NOT_FOUND"),
  message: z.string(),
});

export const appointmentCannotBeCancelledErrorSchema = z.object({
  error: z.literal("INVALID_STATUS"),
  message: z.string(),
});

export const lateCancelationAppointmentErrorSchema = z.object({
  error: z.literal("LATE_CANCELLATION"),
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

export const forbiddenErrorSchema = z.object({
  error: z.literal("FORBIDDEN"),
  message: z.string(),
});

export const cancelAppointmentResponses = {
  204: successCancelAppointmentResponse,
  401: unauthorizedErrorSchema,
  403: forbiddenErrorSchema,
  404: appointmentNotFoundErrorSchema,
  422: z.union([appointmentCannotBeCancelledErrorSchema, lateCancelationAppointmentErrorSchema]),
  500: internalServerError,
};
