import {
  Service,
  ServiceFilterParams,
  ServicesRepository,
  updateServiceData,
} from "@/repositories/services-repository.js";

export class InMemoryServicesRepository implements ServicesRepository {
  public items: Service[] = [];

  async create(service: Service) {
    this.items.push(service);

    return service;
  }

  async update(data: updateServiceData) {
    const service = this.items.find((item) => item.id === data.id);

    if (!service) {
      return null;
    }

    if (data.name !== undefined) {
      service.name = data.name;
    }

    if (data.price !== undefined) {
      service.price = data.price;
    }

    if (data.durationMinutes !== undefined) {
      service.durationMinutes = data.durationMinutes;
    }

    service.updatedAt = new Date();

    return service;
  }

  async deactivate(id: string) {
    const service = this.items.find((item) => item.id === id);

    if (!service) {
      return null;
    }

    service.active = false;
    service.updatedAt = new Date();

    return service;
  }

  async findById(id: string) {
    const service = this.items.find((item) => item.id === id);

    if (!service) {
      return null;
    }

    return service;
  }

  async list({ page }: ServiceFilterParams) {
    const PAGE_SIZE = 10;

    return this.items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  }
}
