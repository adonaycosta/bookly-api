import { ServicesRepository } from "@/repositories/services-repository.js";
import { ServiceNotFoundError } from "./errors/service-not-found-error.js";

export type DeactivateServiceRequest = {
  id: string;
};

export class DeactivateServiceUseCase {
  constructor(private servicesRepository: ServicesRepository) {}

  async execute({ id }: DeactivateServiceRequest): Promise<void> {
    const service = await this.servicesRepository.deactivate(id);

    if (!service) {
      throw new ServiceNotFoundError();
    }
  }
}
