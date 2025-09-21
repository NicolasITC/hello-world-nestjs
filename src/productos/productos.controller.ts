import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Put,
  ParseIntPipe,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get() // GET /productos
  getAllProductos() {
    return this.productosService.findAllProductos();
  }

  @Get(':id') // GET /productos/1
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.findOne(+id);
  }

  @Post() // POST /productos/ {body}
  createProducto(@Body() createProductoDto: CreateProductoDto) {
    return this.productosService.create(
      createProductoDto.nombre,
      createProductoDto.precio,
    );
  }

  @Put(':id') // PUT /productos/1
  updateProducto(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { nombre: string; precio: number },
  ) {
    return this.productosService.update(+id, body.nombre, body.precio);
  }

  @Delete(':id') // DELETE /productos/1
  deleteProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.remove(+id);
  }
}
