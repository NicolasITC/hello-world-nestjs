import { Injectable } from '@nestjs/common';

@Injectable()
export class VentasService {
  private ventas = [
    { id: 1, fecha: '22/01/2025', precio: 200, producto_id: 1 },
    { id: 2, fecha: '05/02/2025', precio: 45, producto_id: 3 },
    { id: 3, fecha: '016/03/2025', precio: 360, producto_id: 2 },
  ];

  // Entrega todos los productos
  findAllVentas() {
    return this.ventas;
  }
}
