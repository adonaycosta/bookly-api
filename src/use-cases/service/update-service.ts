import { Service, ServicesRepository } from "@/repositories/services-repository.js";
import { InvalidServicePriceError } from "./errors/invalid-price-error.js";
import { InvalidServiceDurationError } from "./errors/invalid-service-duration-error.js";
import { InvalidServiceNameError } from "./errors/invalid-service-name-error.js";
import { NoFieldsToUpdateError } from "./errors/no-fields-to-update-error.js";
import { ServiceNotFoundError } from "./errors/service-not-found-error.js";

export type UpdateServiceUseCaseRequest = {
  id: string;
  name?: string;
  price?: number;
  durationMinutes?: number;
};

export type UpdateServiceUseCaseResponse = {
  updatedService: Service;
};

export class UpdateServiceUseCase {
  constructor(private servicesRepository: ServicesRepository) {}

  async execute({
    id,
    name,
    price,
    durationMinutes,
  }: UpdateServiceUseCaseRequest): Promise<UpdateServiceUseCaseResponse> {
    if (name === undefined && price === undefined && durationMinutes === undefined) {
      throw new NoFieldsToUpdateError();
    }

    if (name !== undefined && name.trim().length < 5) {
      throw new InvalidServiceNameError();
    }

    if (price !== undefined && price <= 0) {
      throw new InvalidServicePriceError();
    }

    if (durationMinutes !== undefined && durationMinutes < 15) {
      throw new InvalidServiceDurationError();
    }

    const updatedService = await this.servicesRepository.update({
      id,
      name,
      price,
      durationMinutes,
    });

    if (!updatedService) {
      throw new ServiceNotFoundError();
    }

    return {
      updatedService,
    };
  }
}
