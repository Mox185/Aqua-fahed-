/**
 * src/features/products/presentation/widgets/ProductCard.tsx
 */

import React from 'react';
import { ProductEntity } from '../../domain/entities/product_entity';
import { motion } from 'motion/react';
import { LucidePlus, LucideMinus, LucideShoppingCart } from 'lucide-react';
import { useCartStore } from '../../../cart/presentation/providers/cart_provider';
import { clsx } from 'clsx';

interface ProductCardProps {
  product: ProductEntity;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, items, updateQuantity, removeItem } = useCartStore();
  const cartItem = items.find(i => i.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-blue-50 flex flex-col h-full"
    >
      <div className="h-32 w-full bg-blue-50/50 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="h-full w-full object-contain p-2"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-10 h-14 bg-white rounded-md shadow-sm border border-primary-light flex flex-col items-center justify-center">
            <div className="w-3 h-1.5 bg-primary-light -mt-4 rounded-t-sm"></div>
            <div className="text-[8px] font-bold text-primary">AQUA</div>
          </div>
        )}
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-bold text-text-primary line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-[10px] text-text-secondary mt-1 line-clamp-1">
          {product.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-text-secondary font-bold uppercase tracking-tighter">Price</span>
          <span className="text-lg font-black text-primary leading-none">
            {product.price.toFixed(3)} <small className="text-[10px]">KWD</small>
          </span>
        </div>

        {quantity === 0 ? (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => addItem(product)}
            className="bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-blue-100 flex items-center justify-center"
          >
            <LucideShoppingCart size={18} />
          </motion.button>
        ) : (
          <div className="flex items-center space-x-2 bg-blue-50 rounded-xl p-1">
            <button 
              onClick={() => quantity === 1 ? removeItem(product.id) : updateQuantity(product.id, quantity - 1)}
              className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary"
            >
              <LucideMinus size={14} />
            </button>
            <span className="text-sm font-bold text-primary w-4 text-center">{quantity}</span>
            <button 
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-8 h-8 rounded-lg bg-primary text-white shadow-sm flex items-center justify-center"
            >
              <LucidePlus size={14} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
