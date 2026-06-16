import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServicesService } from './services.service';

@ApiTags('services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @UseGuards(JwtAuthGuard) // Solo usuarios autenticados.
  @ApiBearerAuth() // Muestra el candado en Swagger.
  @ApiOperation({ summary: 'Publicar un servicio (requiere token JWT)' })
  create(@Body() dto: CreateServiceDto, @Req() req: Request) {
    // El providerId sale del token (req.user), NO del body.
    const user = req.user as { id: number };
    return this.servicesService.create(dto, user.id);
  }
}
