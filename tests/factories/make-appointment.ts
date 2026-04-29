import { randomUUID } from "node:crypto";
import { faker } from "@faker-js/faker";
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
    ...overrides,
  };
}
