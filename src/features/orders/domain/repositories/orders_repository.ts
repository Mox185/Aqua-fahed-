/**
 * src/features/orders/domain/repositories/orders_repository.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { OrderEntity } from '../entities/order_entity';

export interface OrdersRepository {
  createOrder(order: OrderEntity): Promise<Either<Failure, string>>;
  getOrders(userId: string): Promise<Either<Failure, OrderEntity[]>>;
  getOrderById(orderId: string): Promise<Either<Failure, OrderEntity>>;
}
