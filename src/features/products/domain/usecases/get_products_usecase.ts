/**
 * src/features/products/domain/usecases/get_products_usecase.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { UseCase } from '../../../../core/usecases/base_usecase';
import { ProductEntity, ProductCategory } from '../entities/product_entity';
import { ProductsRepository } from '../repositories/products_repository';

interface GetProductsParams {
  category?: ProductCategory;
}

export class GetProductsUseCase extends UseCase<ProductEntity[], GetProductsParams> {
  constructor(private repository: ProductsRepository) {
    super();
  }

  async call(params: GetProductsParams): Promise<Either<Failure, ProductEntity[]>> {
    return await this.repository.getProducts(params.category);
  }
}
