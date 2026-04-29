export type CreateServiceData = {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  active: boolean;
};

export type Service = {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  active: boolean;
  createdAt: Date;
  updatedAt?: Date;
};

export type updateServiceData = {
  id: string;
  name?: string;
  price?: number;
  durationMinutes?: number;
};

export type ServiceFilterParams = {
  page: number;
};

export interface ServicesRepository {
  create(service: CreateServiceData): Promise<Service>;
  findById(id: string): Promise<Service | null>;
  list({ page }: ServiceFilterParams): Promise<Service[]>;
  update(data: updateServiceData): Promise<Service | null>;
  deactivate(id: string): Promise<Service | null>;
}
