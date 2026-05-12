import { AppointmentStatus } from "@prisma/client";
import { z } from "zod";
import { serviceNotFoundErrorSchema } from "../../services/schemas/deactivate-service-schemas.js";

export const createAppointmentBodySchema = z.object({
  staffId: z.string(),
  serviceId: z.string(),
  startAt: z.iso.datetime(),
});

export type CreateAppointmentBody = z.infer<typeof createAppointmentBodySchema>;

export const successCreateAppointmentResponseSchema = z.object({
  appointment: z.object({
    id: z.string(),
    customerId: z.string(),
    staffId: z.string(),
    serviceId: z.string(),
    durationMinutes: z.number().int(),
    startAt: z.date(),
    status: z.enum(AppointmentStatus),
  }),
});

export const customerNotFoundErrorSchema = z.object({
  error: z.literal("CUSTOMER_NOT_FOUND"),
  message: z.string(),
});

export const staffMemberNotFoundErrorSchema = z.object({
  error: z.literal("STAFF_MEMBER_NOT_FOUND"),
  message: z.string(),
});

export const inactiveServiceErrorSchema = z.object({
  error: z.literal("INACTIVED_SERVICE"),
  message: z.string(),
});

export const appointmentConflictErrorSchema = z.object({
  error: z.literal("APPOINTMENT_CONFLICT"),
  message: z.string(),
});

export const internalServerError = z.object({
  error: z.literal("INTERNAL_SERVER_ERROR"),
  message: z.string(),
});

export const validationErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
});

export const unauthorizedErrorSchema = z.object({
  error: z.literal("UNAUTHORIZED"),
  message: z.string(),
});

export const appointmentInPastErrorSchema = z.object({
  error: z.literal("APPOINTMENT_IN_PAST_ERROR"),
  message: z.string(),
});

export const createAppointmentsResponses = {
  201: successCreateAppointmentResponseSchema,
  400: validationErrorSchema,
  401: unauthorizedErrorSchema,
  404: z.union([
    customerNotFoundErrorSchema,
    staffMemberNotFoundErrorSchema,
    serviceNotFoundErrorSchema,
  ]),
  422: z.union([
    inactiveServiceErrorSchema,
    appointmentConflictErrorSchema,
    appointmentInPastErrorSchema,
  ]),
  500: internalServerError,
};
