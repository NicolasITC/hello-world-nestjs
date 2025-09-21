/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductoDto {
  @IsString()
  nombre: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  precio: number;
}
