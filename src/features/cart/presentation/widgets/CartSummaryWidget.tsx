/**
 * src/features/cart/presentation/widgets/CartSummaryWidget.tsx
 */

import React from 'react';
import { useCartStore } from '../providers/cart_provider';
import { motion } from 'motion/react';
import { LucideArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CartSummaryWidget: React.FC = () => {
  const { totalAmount, itemCount } = useCartStore();
  const navigate = useNavigate();
  const deliveryFee = 5.00;

  if (itemCount === 0) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-blue-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-40"
    >
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Your Cart</p>
            <p className="text-sm font-bold text-text-primary">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Total with Delivery</p>
            <p className="text-xl font-black text-primary">{(totalAmount + deliveryFee).toFixed(3)} KWD</p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/cart')}
          className="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center justify-center space-x-2"
        >
          <span>View Cart & Checkout</span>
          <LucideArrowRight size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
};
