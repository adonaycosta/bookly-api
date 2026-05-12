import { PrismaServiceRepository } from "@/infra/database/prisma/prisma-service-repository.js";
import { DeactivateServiceUseCase } from "@/use-cases/service/deactivate-service.js";

export function makeDeactivateService() {
  const serviceRepository = new PrismaServiceRepository();

  const deactivateServiceUseCase = new DeactivateServiceUseCase(serviceRepository);

  return deactivateServiceUseCase;
}
