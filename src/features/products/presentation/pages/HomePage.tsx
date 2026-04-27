/**
 * src/features/products/presentation/pages/HomePage.tsx
 */

import React, { useEffect, useState } from 'react';
import { useProductsStore } from '../providers/products_provider';
import { useAuthStore } from '../../../auth/presentation/providers/auth_provider';
import { CategoryChip } from '../widgets/CategoryChip';
import { ProductCard } from '../widgets/ProductCard';
import { ProductCategory } from '../../domain/entities/product_entity';
import { motion, AnimatePresence } from 'motion/react';
import { LucideMapPin, LucideSearch, LucideUser, LucideLogOut, LucideLayoutDashboard } from 'lucide-react';
import { CartSummaryWidget } from '../../../cart/presentation/widgets/CartSummaryWidget';

export const HomePage: React.FC = () => {
  const { products, loading, error, fetchProducts } = useProductsStore();
  const { user, logout } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('gallons');

  useEffect(() => {
    fetchProducts(selectedCategory);
  }, [selectedCategory, fetchProducts]);

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'gallons', label: 'Gallons' },
    { id: 'cases', label: 'Cases' },
    { id: 'bottles', label: 'Bottles' },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* App Bar */}
      <header className="px-6 pt-8 pb-4 bg-white shadow-sm border-b border-blue-50">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
              <LucideMapPin size={22} />
            </div>
            <div>
              <p className="text-[10px] text-text-secondary uppercase font-bold tracking-tight">Delivery to</p>
              <h2 className="text-sm font-bold text-primary flex items-center">
                Salmiya, Kuwait <span className="ml-1 text-xs">▼</span>
              </h2>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {user?.email === 'x14x002@gmail.com' && (
              <button 
                onClick={() => window.location.href = '/admin'}
                className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100"
                title="Admin Dashboard"
              >
                <LucideLayoutDashboard size={20} />
              </button>
            )}
            <button 
              onClick={() => logout()}
              className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-text-secondary"
            >
              <LucideLogOut size={18} />
            </button>
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-blue-100">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-full h-full rounded-xl object-cover" />
              ) : (
                <LucideUser size={20} />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h1 className="text-2xl font-black text-text-primary tracking-tight">
            Stay Hydrated, <span className="text-primary">{user?.displayName || 'Friend'}!</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1 font-medium">What type of water do you need today?</p>
        </div>
      </header>

      {/* Show Error if exists */}
      {error && (
        <div className="px-6 mt-4">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center space-x-3 text-red-600">
            <div className="text-xs font-bold flex-1">
              <p>Firebase Error:</p>
              <p className="opacity-80 font-mono mt-1 break-all">{error}</p>
            </div>
            <button 
              onClick={() => fetchProducts(selectedCategory)}
              className="text-[10px] bg-red-600 text-white px-3 py-1 rounded-lg font-bold uppercase"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="px-6 py-6 flex space-x-3 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            category={cat.id}
            label={cat.label}
            isSelected={selectedCategory === cat.id}
            onClick={setSelectedCategory}
          />
        ))}
      </div>

      {/* Products Grid */}
      <div className="px-6">
        <div className="grid grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {loading ? (
              // Loading Skeletons
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-blue-50 h-64 animate-pulse">
                  <div className="h-32 w-full bg-slate-100 rounded-xl mb-4"></div>
                  <div className="h-4 w-3/4 bg-slate-100 rounded mb-2"></div>
                  <div className="h-3 w-1/2 bg-slate-100 rounded"></div>
                  <div className="mt-auto flex justify-between">
                    <div className="h-6 w-12 bg-slate-100 rounded"></div>
                    <div className="h-8 w-8 bg-slate-100 rounded"></div>
                  </div>
                </div>
              ))
            ) : products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-2 py-12 text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <LucideSearch size={32} />
                </div>
                <h3 className="text-sm font-bold text-text-primary">No products found</h3>
                <p className="text-xs text-text-secondary mt-1">Try another category or check back later.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Cart Summary */}
      <CartSummaryWidget />
    </div>
  );
};
