import { Prisma } from "@prisma/client";
import { CreateServiceData } from "@/repositories/services-repository.js";

export class ServicesMapper {
  static toPrisma(service: CreateServiceData): Prisma.ServiceUncheckedCreateInput {
    return {
      id: service.id,
      name: service.name,
      price: service.price,
      durationMinutes: service.durationMinutes,
      active: service.active,
    };
  }
}
