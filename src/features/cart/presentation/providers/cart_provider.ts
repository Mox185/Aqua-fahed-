/**
 * src/features/cart/presentation/providers/cart_provider.ts
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItemEntity } from '../../domain/entities/cart_item_entity';
import { ProductEntity } from '../../../products/domain/entities/product_entity';

interface CartState {
  items: CartItemEntity[];
  totalAmount: number;
  itemCount: number;
  addItem: (product: ProductEntity) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalAmount: 0,
      itemCount: 0,
      
      addItem: (product) => {
        const { items } = get();
        const existingItem = items.find(i => i.product.id === product.id);
        
        let newItems;
        if (existingItem) {
          newItems = items.map(i => 
            i.product.id === product.id 
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
        } else {
          newItems = [...items, { product, quantity: 1 }];
        }
        
        const total = newItems.reduce((acc, i) => acc + (i.product.price * i.quantity), 0);
        const count = newItems.reduce((acc, i) => acc + i.quantity, 0);
        
        set({ items: newItems, totalAmount: total, itemCount: count });
      },
      
      removeItem: (productId) => {
        const { items } = get();
        const newItems = items.filter(i => i.product.id !== productId);
        
        const total = newItems.reduce((acc, i) => acc + (i.product.price * i.quantity), 0);
        const count = newItems.reduce((acc, i) => acc + i.quantity, 0);
        
        set({ items: newItems, totalAmount: total, itemCount: count });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) return;
        const { items } = get();
        const newItems = items.map(i => 
          i.product.id === productId 
            ? { ...i, quantity }
            : i
        );
        
        const total = newItems.reduce((acc, i) => acc + (i.product.price * i.quantity), 0);
        const count = newItems.reduce((acc, i) => acc + i.quantity, 0);
        
        set({ items: newItems, totalAmount: total, itemCount: count });
      },
      
      clearCart: () => set({ items: [], totalAmount: 0, itemCount: 0 }),
    }),
    {
      name: 'aquaflow-cart-storage',
    }
  )
);
