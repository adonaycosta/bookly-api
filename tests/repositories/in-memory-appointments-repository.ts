import {
  Appointment,
  AppointmentsFilterParams,
  AppointmentsRepository,
} from "@/repositories/appointments-repository.js";

export class InMemoryAppointmentsRepository implements AppointmentsRepository {
  public items: Appointment[] = [];

  async create(appointment: Appointment) {
    this.items.push(appointment);

    return appointment;
  }

  async findById(id: string) {
    const appointment = this.items.find((item) => item.id === id);

    if (!appointment) {
      return null;
    }

    return appointment;
  }

  async findConflict(staffId: string, startAt: Date, durationMinutes: number) {
    const newStart = startAt;

    const newEnd = new Date(newStart.getTime() + durationMinutes * 60_000);

    const appointment = this.items.find((item) => {
      if (item.staffId !== staffId) {
        return false;
      }

      if (item.status === "CANCELLED") {
        return false;
      }

      const existingStart = item.startAt;

      const existingEnd = new Date(existingStart.getTime() + item.durationMinutes * 60_000);

      return newStart < existingEnd && newEnd > existingStart;
    });

    return appointment ?? null;
  }

  async cancel(id: string) {
    const appointment = this.items.find((item) => item.id === id);

    if (!appointment) {
      return null;
    }

    appointment.status = "CANCELLED";
    appointment.updatedAt = new Date();

    return appointment;
  }

  async fetchByCustomerId({ page, customerId }: AppointmentsFilterParams) {
    const PAGE_SIZE = 10;

    return this.items
      .filter((item) => item.customerId === customerId)
      .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  }

  async fetchMany(page: number) {
    const PAGE_SIZE = 10;

    return this.items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  }
}
