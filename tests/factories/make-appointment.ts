import { randomUUID } from "node:crypto";
import { faker } from "@faker-js/faker";
import { prisma } from "@/infra/database/prisma.js";
import { Appointment } from "@/repositories/appointments-repository.js";

export async function makeAppointment(overrides: Partial<Appointment> = {}): Promise<Appointment> {
  return {
    id: randomUUID(),
    customerId: randomUUID(),
    staffId: randomUUID(),
    serviceId: randomUUID(),
    status: "PENDING",
    durationMinutes: faker.helpers.arrayElement([15, 30, 45, 60]),
    startAt: new Date(),
    createdAt: new Date(),
    updatedAt: null,
    ...overrides,
  };
}

export async function makeAndPersistAppointment(overrides: Partial<Appointment> = {}) {
  const appointment = await prisma.appointment.create({
    data: {
      id: overrides.id ?? randomUUID(),
      customerId: overrides.customerId ?? randomUUID(),
      staffId: overrides.staffId ?? randomUUID(),
      serviceId: overrides.serviceId ?? randomUUID(),
      status: overrides.status ?? "PENDING",
      durationMinutes: overrides.durationMinutes ?? faker.helpers.arrayElement([15, 30, 45, 60]),
      startAt: overrides.startAt ?? new Date(),
      createdAt: overrides.createdAt ?? new Date(),
    },
  });

  return { appointment };
}

export type makeAndPersistAppointmentParams = {
  quantity?: number;
  override?: Parameters<typeof makeAppointment>[0];
};

export async function makeAndPersistManyAppointments({
  quantity = 1,
  override,
}: makeAndPersistAppointmentParams) {
  for (let i = 0; i < quantity; i++) {
    await makeAndPersistAppointment(override);
  }
}
