import { Prisma, Appointment as PrismaAppointment } from "@prisma/client";
import {
  AppointmentsCreateData,
  Appointment as DomainAppointment,
} from "@/repositories/appointments-repository.js";

export class AppointmentMapper {
  static toPrisma(appointment: AppointmentsCreateData): Prisma.AppointmentUncheckedCreateInput {
    return {
      id: appointment.id,
      customerId: appointment.customerId,
      staffId: appointment.staffId,
      serviceId: appointment.serviceId,
      durationMinutes: appointment.durationMinutes,
      startAt: appointment.startAt,
      status: appointment.status,
    };
  }

  static toDomain(appointment: PrismaAppointment): DomainAppointment {
    return {
      id: appointment.id,
      customerId: appointment.customerId,
      serviceId: appointment.serviceId,
      staffId: appointment.staffId,
      durationMinutes: appointment.durationMinutes,
      startAt: appointment.startAt,
      status: appointment.status,
      createdAt: appointment.createdAt,
      updatedAt: appointment.updatedAt,
    };
  }
}
