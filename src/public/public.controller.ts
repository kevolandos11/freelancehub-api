import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  // GET /public/services — abierto, sin token.
  @Get('services')
  @ApiOperation({
    summary: 'Catálogo público de servicios (no requiere token)',
  })
  findAll() {
    return this.servicesService.findAllPublic();
  }
}
