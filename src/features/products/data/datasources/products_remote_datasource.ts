/**
 * src/features/products/data/datasources/products_remote_datasource.ts
 */

import { 
  Firestore, 
  collection, 
  getDocs, 
  query, 
  where, 
  doc, 
  getDoc 
} from 'firebase/firestore';
import { ProductModel } from '../models/product_model';
import { ProductCategory } from '../../domain/entities/product_entity';
import { handleFirestoreError, OperationType } from '../../../../core/utils/firebase_errors';

export interface ProductsRemoteDataSource {
  getProducts(category?: ProductCategory): Promise<ProductModel[]>;
  getProductById(id: string): Promise<ProductModel>;
}

export class ProductsRemoteDataSourceImpl implements ProductsRemoteDataSource {
  constructor(private firestore: Firestore) {}

  async getProducts(category?: ProductCategory): Promise<ProductModel[]> {
    const productsPath = 'products';
    const productsRef = collection(this.firestore, productsPath);
    let q = query(productsRef);
    
    if (category) {
      q = query(productsRef, where('category', '==', category));
    }
    
    try {
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ProductModel.fromFirestore(doc.id, doc.data()));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, productsPath);
    }
  }

  async getProductById(id: string): Promise<ProductModel> {
    const productPath = `products/${id}`;
    const productRef = doc(this.firestore, 'products', id);
    try {
      const docSnap = await getDoc(productRef);
      
      if (docSnap.exists()) {
        return ProductModel.fromFirestore(docSnap.id, docSnap.data());
      } else {
        throw new Error(`Product with ID ${id} not found`);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, productPath);
    }
  }
}
