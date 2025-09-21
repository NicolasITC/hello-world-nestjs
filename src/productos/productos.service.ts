import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private productosRepo: Repository<Producto>,
  ) {}

  // Entrega todos los productos
  findAllProductos() {
    return this.productosRepo.find();
  }

  // Entrega un producto indicado por el ID
  findOne(id: number) {
    return this.productosRepo.findOneBy({ id });
  }

  // Crea un nuevo producto
  create(nombre: string, precio: number) {
    const nuevo = this.productosRepo.create({ nombre, precio });
    return this.productosRepo.save(nuevo);
  }

  // Actualiza un producto indicado por el ID
  async update(id: number, nombre: string, precio: number) {
    await this.productosRepo.update(id, { nombre, precio });
    return this.findOne(id);
  }

  // Elimina un producto por ID
  async remove(id: number) {
    const producto = await this.findOne(id);
    if (!producto) return null;
    await this.productosRepo.delete(id);
    return producto;
  }
}
