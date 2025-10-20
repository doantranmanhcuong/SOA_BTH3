import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'product-service.db', // DB riêng
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Tự sync schema (dev only)
      logging: false,
    }),
    ProductModule,
  ],
})
export class AppModule {}