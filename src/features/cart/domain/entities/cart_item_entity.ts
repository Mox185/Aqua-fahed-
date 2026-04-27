/**
 * src/features/cart/domain/entities/cart_item_entity.ts
 */

import { ProductEntity } from '../../../products/domain/entities/product_entity';

export interface CartItemEntity {
  product: ProductEntity;
  quantity: number;
}
