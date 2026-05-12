export type AppointmentsCreateData = {
  id: string;
  customerId: string;
  staffId: string;
  serviceId: string;
  startAt: Date;
  durationMinutes: number;
  status: AppointmentStatus;
};

export type Appointment = {
  id: string;
  customerId: string;
  staffId: string;
  serviceId: string;
  startAt: Date;
  durationMinutes: number;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date | null;
};

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW"
  | "RESCHEDULED";

export type AppointmentsFilterParams = {
  customerId: string;
  page: number;
};

export interface AppointmentsRepository {
  create(appointment: AppointmentsCreateData): Promise<Appointment>;
  findConflict(
    staffId: string,
    startAt: Date,
    durationMinutes: number,
  ): Promise<Appointment | null>;
  findById(id: string): Promise<Appointment | null>;
  cancel(id: string): Promise<Appointment | null>;
  fetchByCustomerId({ customerId, page }: AppointmentsFilterParams): Promise<Appointment[]>;
  fetchMany(page: number): Promise<Appointment[]>;
}
