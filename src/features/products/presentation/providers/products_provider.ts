/**
 * src/features/products/presentation/providers/products_provider.ts
 */

import { create } from 'zustand';
import { ProductEntity, ProductCategory } from '../../domain/entities/product_entity';
import { ProductsRepositoryImpl } from '../../data/repositories/products_repository_impl';
import { ProductsRemoteDataSourceImpl } from '../../data/datasources/products_remote_datasource';
import { db } from '../../../../core/di/injection_container';
import { GetProductsUseCase } from '../../domain/usecases/get_products_usecase';
import { isRight } from 'fp-ts/Either';

const productsDataSource = new ProductsRemoteDataSourceImpl(db);
const productsRepo = new ProductsRepositoryImpl(productsDataSource);
const getProductsUseCase = new GetProductsUseCase(productsRepo);

interface ProductsState {
  products: ProductEntity[];
  loading: boolean;
  error: string | null;
  fetchProducts: (category?: ProductCategory) => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set) => ({
  products: [],
  loading: false,
  error: null,
  
  fetchProducts: async (category) => {
    set({ loading: true, error: null });
    const result = await getProductsUseCase.call({ category });
    if (isRight(result)) {
      set({ products: result.right, loading: false });
    } else {
      set({ error: result.left.message, loading: false });
    }
  }
}));
