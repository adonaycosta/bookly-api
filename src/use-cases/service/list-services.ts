import { Service, ServicesRepository } from "@/repositories/services-repository.js";

export type ListServicesUseCaseRequest = {
  page: number;
};

export type ListServicesUseCaseResponse = {
  services: Service[];
};

export class ListServicesUseCase {
  constructor(private servicesRepository: ServicesRepository) {}

  async execute({ page }: ListServicesUseCaseRequest): Promise<ListServicesUseCaseResponse> {
    const services = await this.servicesRepository.list({ page });

    return {
      services,
    };
  }
}
