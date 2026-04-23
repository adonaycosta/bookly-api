import { makeService } from "tests/factories/make-service.js";
import { InMemoryServicesRepository } from "tests/repositories/in-memory-services-repostiory.js";
import { InvalidServicePriceError } from "./errors/invalid-price-error.js";
import { InvalidServiceDurationError } from "./errors/invalid-service-duration-error.js";
import { InvalidServiceNameError } from "./errors/invalid-service-name-error.js";
import { NoFieldsToUpdateError } from "./errors/no-fields-to-update-error.js";
import { ServiceNotFoundError } from "./errors/service-not-found-error.js";
import { UpdateServiceUseCase } from "./update-service.js";

describe("Update Service Use Case", () => {
  let servicesRepository: InMemoryServicesRepository;
  let sut: UpdateServiceUseCase;

  beforeEach(() => {
    servicesRepository = new InMemoryServicesRepository();
    sut = new UpdateServiceUseCase(servicesRepository);
  });

  it("Should be able to update Service name.", async () => {
    const service = await makeService({
      name: "Old service name",
    });

    await servicesRepository.create(service);

    await sut.execute({
      id: service.id,
      name: "New service name",
    });

    expect(servicesRepository.items[0].name).toBe("New service name");
    expect(servicesRepository.items[0].updatedAt).toBeTruthy();
  });

  it("Should be able to update Service price.", async () => {
    const service = await makeService({
      price: 35,
    });

    await servicesRepository.create(service);

    await sut.execute({
      id: service.id,
      price: 55,
    });

    expect(servicesRepository.items[0].price).toBe(55);
    expect(servicesRepository.items[0].updatedAt).toBeTruthy();
  });

  it("Should be able to update Service duration.", async () => {
    const service = await makeService({
      durationMinutes: 25,
    });

    await servicesRepository.create(service);

    await sut.execute({
      id: service.id,
      durationMinutes: 40,
    });

    expect(servicesRepository.items[0].durationMinutes).toBe(40);
    expect(servicesRepository.items[0].updatedAt).toBeTruthy();
  });

  it("Should be able to update multiple service fields..", async () => {
    const service = await makeService({
      name: "Old name",
      durationMinutes: 25,
    });

    await servicesRepository.create(service);

    await sut.execute({
      id: service.id,
      name: "New name",
      durationMinutes: 40,
    });

    expect(servicesRepository.items[0]).toMatchObject({
      name: "New name",
      durationMinutes: 40,
      price: service.price,
    });

    expect(servicesRepository.items[0].updatedAt).toBeTruthy();
  });

  it("Should throw not found error when service does not exist.", async () => {
    await expect(() =>
      sut.execute({
        id: "not-exists",
        name: "New name",
      }),
    ).rejects.toBeInstanceOf(ServiceNotFoundError);
  });

  it("Should not update service without fields", async () => {
    const service = await makeService();

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        id: service.id,
      }),
    ).rejects.toBeInstanceOf(NoFieldsToUpdateError);
  });

  it.each([
    ["empty values.", { name: "          " }],
    ["less 5 characters.", { name: "test" }],
  ])("Should not be able to update Service name with %s.", async (_, invalidValues) => {
    const service = await makeService();

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        id: service.id,
        ...invalidValues,
      }),
    ).rejects.toBeInstanceOf(InvalidServiceNameError);

    expect(servicesRepository.items[0]).toEqual(service);
    expect(servicesRepository.items[0].updatedAt).toBeUndefined();
  });

  it.each([
    ["negative value.", { price: -10 }],
    ["zero value.", { price: 0 }],
  ])("Should not be able to update Service price with %s.", async (_, invalidValues) => {
    const service = await makeService();

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        id: service.id,
        ...invalidValues,
      }),
    ).rejects.toBeInstanceOf(InvalidServicePriceError);

    expect(servicesRepository.items[0]).toEqual(service);
    expect(servicesRepository.items[0].updatedAt).toBeUndefined();
  });

  it.each([
    ["negative value.", { durationMinutes: -10 }],
    ["less 15 minutes", { durationMinutes: 14 }],
  ])("Should not be able to update Service duration with %s.", async (_, invalidValues) => {
    const service = await makeService();

    await servicesRepository.create(service);

    await expect(() =>
      sut.execute({
        id: service.id,
        ...invalidValues,
      }),
    ).rejects.toBeInstanceOf(InvalidServiceDurationError);

    expect(servicesRepository.items[0]).toEqual(service);
    expect(servicesRepository.items[0].updatedAt).toBeUndefined();
  });
});
