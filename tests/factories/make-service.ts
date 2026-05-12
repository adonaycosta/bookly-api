import { randomUUID } from "node:crypto";
import { faker } from "@faker-js/faker";
import { prisma } from "@/infra/database/prisma.js";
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

export async function makeAndPersistService(
  overrides?: Partial<{
    id: string;
    name: string;
    price: number;
    durationMinutes: number;
    active: boolean;
  }>,
) {
  const service = await prisma.service.create({
    data: {
      id: overrides?.id ?? randomUUID(),
      name: overrides?.name ?? faker.commerce.productName(),
      price: overrides?.price ?? faker.number.int({ min: 0, max: 1000 }),
      durationMinutes: overrides?.durationMinutes ?? faker.helpers.arrayElement([15, 30, 45, 60]),
      active: overrides?.active ?? true,
    },
  });

  return {
    service,
  };
}

export type MakeAndPersistManyServicesParams = {
  quantity?: number;
  override?: Parameters<typeof makeService>[0];
};

export async function makeAndPersistManyServices({
  quantity = 1,
  override,
}: MakeAndPersistManyServicesParams) {
  for (let i = 0; i < quantity; i++) {
    await makeAndPersistService(override);
  }
}
