import { makeService } from "tests/factories/make-service.js";
import { InMemoryServicesRepository } from "tests/repositories/in-memory-services-repostiory.js";
import { InvalidPageNumberError } from "../appointment/errors/invalid-page-number-error.js";
import { ListServicesUseCase } from "./list-services.js";

describe("List Services Use Case", () => {
  let servicesRepository: InMemoryServicesRepository;
  let sut: ListServicesUseCase;

  beforeEach(() => {
    servicesRepository = new InMemoryServicesRepository();
    sut = new ListServicesUseCase(servicesRepository);
  });

  it("Should be able list all Services.", async () => {
    for (let i = 0; i < 3; i++) {
      const service = await makeService({
        id: `${i}`,
      });

      await servicesRepository.create(service);
    }

    const result = await sut.execute({ page: 1 });

    expect(result.services).toHaveLength(3);
    expect(result.services).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "0" }),
        expect.objectContaining({ id: "1" }),
        expect.objectContaining({ id: "2" }),
      ]),
    );
  });

  it("Should be able list all Services with max of 10 per page.", async () => {
    for (let i = 0; i < 13; i++) {
      const service = await makeService({
        id: `${i}`,
      });

      await servicesRepository.create(service);
    }

    const result = await sut.execute({ page: 2 });

    expect(result.services).toHaveLength(3);
    expect(result.services).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "11" }),
        expect.objectContaining({ id: "12" }),
      ]),
    );
  });

  it("Should return error if page number is invalid.", async () => {
    await expect(() => sut.execute({ page: -8 })).rejects.toBeInstanceOf(InvalidPageNumberError);
  });
});
