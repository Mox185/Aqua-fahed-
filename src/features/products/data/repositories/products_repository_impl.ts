/**
 * src/features/products/data/repositories/products_repository_impl.ts
 */

import { Either, left, right } from 'fp-ts/Either';
import { ProductsRepository } from '../../domain/repositories/products_repository';
import { ProductEntity, ProductCategory } from '../../domain/entities/product_entity';
import { Failure, ServerFailure } from '../../../../core/errors/failures';
import { ProductsRemoteDataSource } from '../datasources/products_remote_datasource';

export class ProductsRepositoryImpl implements ProductsRepository {
  constructor(private dataSource: ProductsRemoteDataSource) {}

  async getProducts(category?: ProductCategory): Promise<Either<Failure, ProductEntity[]>> {
    try {
      const productModels = await this.dataSource.getProducts(category);
      return right(productModels);
    } catch (error: any) {
      return left(new ServerFailure(error.message));
    }
  }

  async getProductById(id: string): Promise<Either<Failure, ProductEntity>> {
    try {
      const productModel = await this.dataSource.getProductById(id);
      return right(productModel);
    } catch (error: any) {
      return left(new ServerFailure(error.message));
    }
  }
}
