import { PrismaServiceRepository } from "@/infra/database/prisma/prisma-service-repository.js";
import { CreateServiceUseCase } from "@/use-cases/service/create-service.js";

export function makeCreateService() {
  const servicesRepository = new PrismaServiceRepository();
  const createServiceUseCase = new CreateServiceUseCase(servicesRepository);

  return createServiceUseCase;
}
