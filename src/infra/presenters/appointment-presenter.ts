import { Appointment } from "@/repositories/appointments-repository.js";

export class AppointmentPresenter {
  static toHTTP(appointment: Appointment) {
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
}
