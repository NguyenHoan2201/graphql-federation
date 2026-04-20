import { Module } from '@nestjs/common';
import { OrderResolver } from './order.resolver';
import { OrderItemResolver } from './orderitem.resolver';

@Module({
  providers: [OrderResolver, OrderItemResolver],
})
export class OrderModule {}
