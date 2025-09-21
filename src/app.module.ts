import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosModule } from './productos/productos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { LoginModule } from './login/login.module';
import { VentasModule } from './ventas/ventas.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'nestdb',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ProductosModule,
    UsuariosModule,
    LoginModule,
    VentasModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
