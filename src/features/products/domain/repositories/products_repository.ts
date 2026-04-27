/**
 * src/features/products/domain/repositories/products_repository.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { ProductEntity, ProductCategory } from '../entities/product_entity';

export interface ProductsRepository {
  getProducts(category?: ProductCategory): Promise<Either<Failure, ProductEntity[]>>;
  getProductById(id: string): Promise<Either<Failure, ProductEntity>>;
}
