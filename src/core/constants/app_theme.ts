/**
 * src/core/constants/app_theme.ts
 *
 * Theme configuration for the AQUAFlow application.
 */

import { AppColors } from './app_colors';

export const AppTheme = {
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
    full: '9999px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  boxShadow: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
    md: '0 4px 12px rgba(0, 0, 0, 0.08)',
    lg: '0 10px 30px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 40px rgba(0, 0, 0, 0.15)',
  },
  animation: {
    spring: {
      type: "spring",
      stiffness: 300,
      damping: 30
    },
    default: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
} as const;
