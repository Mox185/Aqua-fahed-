/**
 * src/features/products/data/models/product_model.ts
 */

import { ProductEntity, ProductCategory } from '../../domain/entities/product_entity';

export class ProductModel implements ProductEntity {
  constructor(
    public id: string,
    public name: string,
    public category: ProductCategory,
    public price: number,
    public imageUrl: string,
    public description: string,
    public isAvailable: boolean,
    public stock: number
  ) {}

  static fromFirestore(id: string, data: any): ProductModel {
    return new ProductModel(
      id,
      data.name ?? '',
      data.category ?? 'gallons',
      data.price ?? 0,
      data.imageUrl ?? '',
      data.description ?? '',
      data.isAvailable ?? true,
      data.stock ?? 0
    );
  }

  toJson() {
    return {
      name: this.name,
      category: this.category,
      price: this.price,
      imageUrl: this.imageUrl,
      description: this.description,
      isAvailable: this.isAvailable,
      stock: this.stock,
    };
  }
}
