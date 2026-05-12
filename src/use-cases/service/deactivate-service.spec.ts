import { makeService } from "tests/factories/make-service.js";
import { InMemoryServicesRepository } from "tests/repositories/in-memory-services-repository.js";
import { DeactivateServiceUseCase } from "./deactivate-service.js";
import { ServiceNotFoundError } from "./errors/service-not-found-error.js";

describe("Deactivate Service Use Case", () => {
  let servicesRepository: InMemoryServicesRepository;
  let sut: DeactivateServiceUseCase;

  beforeEach(() => {
    servicesRepository = new InMemoryServicesRepository();
    sut = new DeactivateServiceUseCase(servicesRepository);
  });

  it("Should deactivate service successfully.", async () => {
    const service = await makeService({
      updatedAt: new Date("2026-01-01"),
    });

    const oldUpdatedAt = service.updatedAt;

    await servicesRepository.create(service);

    await sut.execute({
      id: service.id,
    });

    expect(servicesRepository.items[0].active).toBe(false);
    expect(servicesRepository.items[0].updatedAt?.getTime()).toBeGreaterThan(
      oldUpdatedAt!.getTime(),
    );
  });

  it("Should throw not found error when service does not exist.", async () => {
    await expect(() =>
      sut.execute({
        id: "not-exist-id",
      }),
    ).rejects.toBeInstanceOf(ServiceNotFoundError);
  });
});
