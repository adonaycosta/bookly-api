import { randomUUID } from "node:crypto";
import {
  Appointment,
  AppointmentsCreateData,
  AppointmentsRepository,
} from "@/repositories/appointments-repository.js";
import { ServicesRepository } from "@/repositories/services-repository.js";
import { StaffRepository } from "@/repositories/staff-repository.js";
import { UsersRepository } from "@/repositories/users-repository.js";
import { ServiceNotFoundError } from "../service/errors/service-not-found-error.js";
import { AppointmentConflictError } from "./errors/appointment-conflict-error.js";
import { AppointmentInPastError } from "./errors/appointment-in-past-error.js";
import { CustomerNotFoundError } from "./errors/customer-not-found-error.js";
import { InactiveServiceError } from "./errors/inactive-service-error.js";
import { StaffMemberNotFoundError } from "./errors/staff-member-not-found-error.js";

export type CreateAppointmentsUseCaseRequest = {
  customerId: string;
  staffId: string;
  serviceId: string;
  startAt: Date;
};

export type CreateAppointmentsUseCaseResponse = {
  appointment: Appointment;
};

export class CreateAppointmentsUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private staffRepository: StaffRepository,
    private servicesRepository: ServicesRepository,
    private appointmentsRepository: AppointmentsRepository,
  ) {}

  async execute({
    customerId,
    staffId,
    serviceId,
    startAt,
  }: CreateAppointmentsUseCaseRequest): Promise<CreateAppointmentsUseCaseResponse> {
    const customer = await this.usersRepository.findById(customerId);

    if (!customer) {
      throw new CustomerNotFoundError();
    }

    const staffMember = await this.staffRepository.findById(staffId);

    if (!staffMember) {
      throw new StaffMemberNotFoundError();
    }

    if (startAt < new Date()) {
      throw new AppointmentInPastError();
    }

    const service = await this.servicesRepository.findById(serviceId);

    if (!service) {
      throw new ServiceNotFoundError();
    }

    if (!service.active) {
      throw new InactiveServiceError();
    }

    const isConflit = await this.appointmentsRepository.findConflict(
      staffId,
      startAt,
      service.durationMinutes,
    );

    if (isConflit) {
      throw new AppointmentConflictError();
    }

    const appointmentData: AppointmentsCreateData = {
      id: randomUUID(),
      staffId: staffMember.id,
      customerId: customer.id,
      serviceId: service.id,
      durationMinutes: service.durationMinutes,
      status: "PENDING",
      startAt,
    };

    const appointment = await this.appointmentsRepository.create(appointmentData);

    return {
      appointment,
    };
  }
}
