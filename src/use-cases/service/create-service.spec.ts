import { InMemoryServicesRepository } from "tests/repositories/in-memory-services-repository.js";
import { CreateServiceUseCase } from "./create-service.js";
import { InvalidServicePriceError } from "./errors/invalid-price-error.js";
import { InvalidServiceDurationError } from "./errors/invalid-service-duration-error.js";
import { InvalidServiceNameError } from "./errors/invalid-service-name-error.js";

describe("Create Service Use Case", () => {
  let servicesRepository: InMemoryServicesRepository;
  let sut: CreateServiceUseCase;

  beforeEach(() => {
    servicesRepository = new InMemoryServicesRepository();
    sut = new CreateServiceUseCase(servicesRepository);
  });

  it("Should be able to create new Service.", async () => {
    const result = await sut.execute({
      name: "Full Beard Trim",
      price: 35,
      durationMinutes: 30,
    });

    expect(servicesRepository.items).toHaveLength(1);
    expect(result.service.id).toBeDefined();
    expect(servicesRepository.items[0]).toMatchObject({
      name: "Full Beard Trim",
      price: 35,
      durationMinutes: 30,
    });
    expect(result.service.updatedAt).not.toBeDefined();
    expect(result.service.active).toBeTruthy();
  });

  it.each([
    ["empty spaces", { name: "      " }],
    ["less 5 characters", { name: "xxxx" }],
  ])("Should not be able to create service if send in name %s", async (_, invalidInputs) => {
    await expect(() =>
      sut.execute({
        price: 35,
        durationMinutes: 30,
        ...invalidInputs,
      }),
    ).rejects.toBeInstanceOf(InvalidServiceNameError);

    expect(servicesRepository.items).toHaveLength(0);
  });

  it.each([
    ["negative value", { price: -25 }],
    ["zero", { price: 0 }],
  ])("Should not be able to create service if send %s in price", async (_, invalidInputs) => {
    await expect(() =>
      sut.execute({
        name: "Full Beard Trim",
        durationMinutes: 30,
        ...invalidInputs,
      }),
    ).rejects.toBeInstanceOf(InvalidServicePriceError);

    expect(servicesRepository.items).toHaveLength(0);
  });

  it.each([
    ["negative value", { durationMinutes: -25 }],
    ["zero", { durationMinutes: 0 }],
  ])("Should not be able to create service if send %s in duration time service", async (_, invalidInputs) => {
    await expect(() =>
      sut.execute({
        name: "Full Beard Trim",
        price: 35,
        ...invalidInputs,
      }),
    ).rejects.toBeInstanceOf(InvalidServiceDurationError);

    expect(servicesRepository.items).toHaveLength(0);
  });
});
