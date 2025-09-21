import { Controller, Get } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly UsuariosService: UsuariosService) {}

  @Get()
  getUsuarios(): string {
    return this.UsuariosService.getUsuarios();
  }
}
