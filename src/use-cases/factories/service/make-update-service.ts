import { PrismaServiceRepository } from "@/infra/database/prisma/prisma-service-repository.js";
import { UpdateServiceUseCase } from "@/use-cases/service/update-service.js";

export function makeUpdateServicesUseCase() {
  const serviceRepository = new PrismaServiceRepository();

  const updateServicesUseCase = new UpdateServiceUseCase(serviceRepository);

  return updateServicesUseCase;
}
