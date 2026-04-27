/**
 * src/features/products/presentation/widgets/CategoryChip.tsx
 */

import React from 'react';
import { ProductCategory } from '../../domain/entities/product_entity';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

interface CategoryChipProps {
  category: ProductCategory;
  label: string;
  isSelected: boolean;
  onClick: (category: ProductCategory) => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({ 
  category, 
  label, 
  isSelected, 
  onClick 
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(category)}
      className={clsx(
        "px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-200",
        isSelected 
          ? "bg-primary text-white shadow-md shadow-blue-200" 
          : "bg-blue-50 text-text-secondary hover:bg-blue-100"
      )}
    >
      {label}
    </motion.button>
  );
};
