import {
  AppointmentsCreateData,
  AppointmentsFilterParams,
  AppointmentsRepository,
} from "@/repositories/appointments-repository.js";
import { AppointmentMapper } from "../mappers/appointments-mapper.js";
import { prisma } from "../prisma.js";

export class PrismaAppointmentsRepository implements AppointmentsRepository {
  async create(appointment: AppointmentsCreateData) {
    const data = AppointmentMapper.toPrisma(appointment);

    const createdAppointment = await prisma.appointment.create({
      data,
    });

    return AppointmentMapper.toDomain(createdAppointment);
  }

  async findConflict(staffId: string, startAt: Date, durationMinutes: number) {
    const newStart = startAt;

    const newEnd = new Date(newStart.getTime() + durationMinutes * 60_000);

    const appointments = await prisma.appointment.findMany({
      where: {
        staffId,
        status: {
          not: "CANCELLED",
        },
        startAt: {
          lte: newEnd,
        },
      },
    });

    const conflict = appointments.find((appointment) => {
      const existingStart = appointment.startAt;

      const existingEnd = new Date(existingStart.getTime() + appointment.durationMinutes * 60_000);

      return newStart < existingEnd && newEnd > existingStart;
    });

    return conflict ? AppointmentMapper.toDomain(conflict) : null;
  }

  async findById(id: string) {
    const appointment = await prisma.appointment.findUnique({
      where: {
        id,
      },
    });

    if (!appointment) {
      return null;
    }

    return AppointmentMapper.toDomain(appointment);
  }

  async cancel(id: string) {
    const appointment = await prisma.appointment.update({
      where: {
        id,
      },
      data: {
        status: "CANCELLED",
      },
    });

    return AppointmentMapper.toDomain(appointment);
  }

  async fetchByCustomerId({ customerId, page }: AppointmentsFilterParams) {
    const PAGE_SIZE = 10;

    const appointments = await prisma.appointment.findMany({
      where: {
        customerId,
      },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });

    return appointments.map(AppointmentMapper.toDomain);
  }

  async fetchMany(page: number) {
    const PAGE_SIZE = 10;

    const appointments = await prisma.appointment.findMany({
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });

    return appointments.map(AppointmentMapper.toDomain);
  }
}
