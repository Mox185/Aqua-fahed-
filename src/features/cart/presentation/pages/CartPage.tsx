/**
 * src/features/cart/presentation/pages/CartPage.tsx
 */

import React from 'react';
import { useCartStore } from '../providers/cart_provider';
import { motion, AnimatePresence } from 'motion/react';
import { LucideArrowLeft, LucideTrash2, LucidePlus, LucideMinus, LucideShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CartPage: React.FC = () => {
  const { items, totalAmount, updateQuantity, removeItem, clearCart } = useCartStore();
  const navigate = useNavigate();
  const deliveryFee = 5.00;

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* App Bar */}
      <header className="px-6 pt-8 pb-4 bg-white shadow-sm border-b border-blue-50 flex items-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary mr-4"
        >
          <LucideArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-text-primary">My Cart</h1>
        <button 
          onClick={() => clearCart()}
          className="ml-auto text-text-secondary hover:text-red-500 transition-colors"
        >
          <LucideTrash2 size={20} />
        </button>
      </header>

      <div className="px-6 py-8">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <LucideShoppingBag size={40} />
              </div>
              <h2 className="text-lg font-bold text-text-primary">Your cart is empty</h2>
              <p className="text-sm text-text-secondary mt-2 mb-8 px-10">Add some premium water products to get started.</p>
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100"
              >
                Start Shopping
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-blue-50 flex items-center"
                >
                  <div className="w-20 h-20 bg-blue-50/50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <img 
                      src={item.product.imageUrl || '/placeholder.png'} 
                      alt={item.product.name} 
                      className="w-12 h-16 object-contain"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-text-primary truncate">{item.product.name}</h3>
                    <p className="text-xs font-black text-primary mt-1">{item.product.price.toFixed(3)} KWD</p>
                    
                    <div className="flex items-center mt-3 space-x-3">
                      <div className="flex items-center space-x-2 bg-blue-50 rounded-lg p-0.5">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-md bg-white shadow-xs flex items-center justify-center text-primary"
                        >
                          <LucideMinus size={12} />
                        </button>
                        <span className="text-xs font-bold text-primary w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-md bg-primary text-white shadow-xs flex items-center justify-center"
                        >
                          <LucidePlus size={12} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.product.id)}
                        className="text-[10px] font-bold text-red-400 uppercase tracking-tighter"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm font-black text-text-primary">
                      {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-[10px] font-bold text-text-secondary">KWD</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {items.length > 0 && (
          <div className="mt-10 space-y-4">
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest px-1">Order Summary</h3>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-blue-50 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-bold text-text-primary">{totalAmount.toFixed(3)} KWD</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">Delivery Fee</span>
                <span className="font-bold text-text-primary">{deliveryFee.toFixed(3)} KWD</span>
              </div>
              <div className="h-px bg-blue-50 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-base font-black text-text-primary">Total</span>
                <span className="text-lg font-black text-primary">{(totalAmount + deliveryFee).toFixed(3)} KWD</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Button */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-blue-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <div className="max-w-md mx-auto">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/tracking')}
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl text-sm font-black shadow-lg shadow-blue-200"
            >
              Place Order & Track Live
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
};
