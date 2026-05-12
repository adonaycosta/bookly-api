import { AppointmentStatus } from "@prisma/client";
import z from "zod";

export const fetchCustomerAppointmentsQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
});

export type FetchCustomerAppointmensQuery = z.infer<typeof fetchCustomerAppointmentsQuerySchema>;

export const appointmentSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  staffId: z.string(),
  serviceId: z.string(),
  durationMinutes: z.number().int(),
  startAt: z.date(),
  status: z.enum(AppointmentStatus),
});

export const fetchCustomerAppointmentsSuccessResponse = z.object({
  appointments: z.array(appointmentSchema),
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

export const validationErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
});

export const fetchCustomerAppointmentsResponses = {
  200: fetchCustomerAppointmentsSuccessResponse,
  400: validationErrorSchema,
  401: unauthorizedErrorSchema,
  403: forbiddenErrorSchema,
  500: internalServerError,
};
