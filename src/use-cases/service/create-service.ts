import { randomUUID } from "node:crypto";
import {
  CreateServiceData,
  Service,
  ServicesRepository,
} from "@/repositories/services-repository.js";
import { InvalidServicePriceError } from "./errors/invalid-price-error.js";
import { InvalidServiceDurationError } from "./errors/invalid-service-duration-error.js";
import { InvalidServiceNameError } from "./errors/invalid-service-name-error.js";

export type CreateServiceUseCaseRequest = {
  name: string;
  price: number;
  durationMinutes: number;
};

export type CreateServiceUseCaseResponse = {
  service: Service;
};

export class CreateServiceUseCase {
  constructor(private servicesRepository: ServicesRepository) {}

  async execute({
    name,
    price,
    durationMinutes,
  }: CreateServiceUseCaseRequest): Promise<CreateServiceUseCaseResponse> {
    if (!name || name.trim().length < 5) {
      throw new InvalidServiceNameError();
    }

    if (!price || price <= 0) {
      throw new InvalidServicePriceError();
    }

    if (!durationMinutes || durationMinutes < 15) {
      throw new InvalidServiceDurationError();
    }

    const serviceData: CreateServiceData = {
      id: randomUUID(),
      name,
      price,
      durationMinutes,
      active: true,
    };

    const service = await this.servicesRepository.create(serviceData);

    return {
      service,
    };
  }
}
