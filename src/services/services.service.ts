import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { Service } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly servicesRepo: Repository<Service>,
  ) {}

  // Crea un servicio asociándolo al freelancer que viene del token.
  create(dto: CreateServiceDto, providerId: number) {
    const service = this.servicesRepo.create({
      ...dto,
      provider: { id: providerId } as User,
    });
    return this.servicesRepo.save(service);
  }

  // Catálogo público: devuelve título, categoría, precio y nombre del proveedor.
  async findAllPublic() {
    const services = await this.servicesRepo.find();
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      price: s.price,
      provider: s.provider?.name ?? null,
    }));
  }
}
