import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuariosService {
  getUsuarios(): string {
    return 'Hola, esto es un usuario!';
  }
}
