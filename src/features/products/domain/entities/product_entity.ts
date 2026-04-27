/**
 * src/features/products/domain/entities/product_entity.ts
 */

export type ProductCategory = 'gallons' | 'cases' | 'bottles';

export interface ProductEntity {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  description: string;
  isAvailable: boolean;
  stock: number;
}
