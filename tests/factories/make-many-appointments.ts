import { Appointment, AppointmentsRepository } from "@/repositories/appointments-repository.js";
import { makeAppointment } from "./make-appointment.js";

export type MakeManyAppointmentsParams = {
  quantity?: number;
  repository: AppointmentsRepository;
  override?: Parameters<typeof makeAppointment>[0];
};

export async function makeManyAppointments({
  quantity = 1,
  repository,
  override,
}: MakeManyAppointmentsParams) {
  const appointments: Appointment[] = [];

  for (let i = 0; i < quantity; i++) {
    const appointment = await makeAppointment(override);

    await repository.create(appointment);

    appointments.push(appointment);
  }

  return appointments;
}
