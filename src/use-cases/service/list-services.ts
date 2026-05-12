import { Service, ServicesRepository } from "@/repositories/services-repository.js";
import { InvalidPageNumberError } from "../appointment/errors/invalid-page-number-error.js";

export type ListServicesUseCaseRequest = {
  page: number;
};

export type ListServicesUseCaseResponse = {
  services: Service[];
};

export class ListServicesUseCase {
  constructor(private servicesRepository: ServicesRepository) {}

  async execute({ page = 1 }: ListServicesUseCaseRequest): Promise<ListServicesUseCaseResponse> {
    if (page < 1) {
      throw new InvalidPageNumberError();
    }

    const services = await this.servicesRepository.list({ page });

    return {
      services,
    };
  }
}
