import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  // Se ejecuta al arrancar la app: inserta un freelancer si no existe ninguno.
  async onApplicationBootstrap() {
    const count = await this.usersRepo.count();
    if (count > 0) return;

    await this.usersRepo.save([
      { name: 'Ana Torres', email: 'ana@freelancehub.com', password: '123456' },
      { name: 'Luis Pérez', email: 'luis@freelancehub.com', password: '123456' },
    ]);

    this.logger.log('Seed: usuarios freelancer creados (password: 123456)');
  }
}
