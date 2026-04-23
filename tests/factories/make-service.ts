import { randomUUID } from "node:crypto";
import { faker } from "@faker-js/faker";
import { Service } from "@/repositories/services-repository.js";

export async function makeService(overrides: Partial<Service> = {}): Promise<Service> {
  return {
    id: randomUUID(),
    name: faker.commerce.productName(),
    price: faker.number.int({ min: 0, max: 1000 }),
    durationMinutes: faker.helpers.arrayElement([15, 30, 45, 60]),
    active: true,
    createdAt: new Date(),
    ...overrides,
  };
}
