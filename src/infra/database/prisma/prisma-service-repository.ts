import {
  CreateServiceData,
  ServiceFilterParams,
  ServicesRepository,
  updateServiceData,
} from "@/repositories/services-repository.js";
import { ServicesMapper } from "../mappers/services-mapper.js";
import { prisma } from "../prisma.js";
import { isPrismaNotFoundError } from "./is-prisma-not-found-error.js";

export class PrismaServiceRepository implements ServicesRepository {
  async create(service: CreateServiceData) {
    const data = ServicesMapper.toPrisma(service);

    const newService = await prisma.service.create({
      data,
    });

    return newService;
  }

  async findById(id: string) {
    const service = await prisma.service.findUnique({
      where: {
        id,
      },
    });

    if (!service) {
      return null;
    }

    return service;
  }

  //TODO ACTIVE = TRUE
  async list({ page }: ServiceFilterParams) {
    const PAGE_SIZE = 10;

    const services = await prisma.service.findMany({
      skip: (page - 1) * PAGE_SIZE,
      take: page * PAGE_SIZE,
    });

    return services;
  }

  async update(data: updateServiceData) {
    const { id, ...rest } = data;

    try {
      const updatedService = await prisma.service.update({
        where: {
          id,
        },
        data: rest,
      });

      return updatedService;
    } catch (error) {
      if (isPrismaNotFoundError(error)) {
        return null;
      }

      throw error;
    }
  }

  async deactivate(id: string) {
    try {
      const service = await prisma.service.update({
        where: {
          id,
        },
        data: {
          active: false,
        },
      });

      return service;
    } catch (error) {
      if (isPrismaNotFoundError(error)) {
        return null;
      }

      throw error;
    }
  }
}
