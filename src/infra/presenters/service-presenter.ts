import { Service } from "@/repositories/services-repository.js";

export class ServicePresenter {
  static toHTTP(service: Service) {
    return {
      id: service.id,
      name: service.name,
      price: service.price,
      durationMinutes: service.durationMinutes,
    };
  }
}
