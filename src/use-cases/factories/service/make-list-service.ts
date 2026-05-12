import { PrismaServiceRepository } from "@/infra/database/prisma/prisma-service-repository.js";
import { ListServicesUseCase } from "@/use-cases/service/list-services.js";

export function makeListServicesUseCase() {
  const serviceRepository = new PrismaServiceRepository();

  const listServicesUseCase = new ListServicesUseCase(serviceRepository);

  return listServicesUseCase;
}
