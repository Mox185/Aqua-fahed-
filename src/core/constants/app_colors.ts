/**
 * src/core/constants/app_colors.ts
 *
 * Color palette for AQUAFlow based on Material 3 specs.
 */

export const AppColors = {
  primary: "#1565C0",     // Deep Blue
  primaryLight: "#42A5F5", // Sky Blue
  secondary: "#0288D1",   // Water Blue
  background: "#F8FBFF",  // Near White
  surface: "#FFFFFF",
  onPrimary: "#FFFFFF",
  textPrimary: "#0D1B2A",
  textSecondary: "#546E7A",
  success: "#2E7D32",
  warning: "#F57C00",
  error: "#C62828",
  border: "#E0E0E0",
  shadow: "rgba(0, 0, 0, 0.1)",
} as const;

export const AppGradients = {
  primary: "linear-gradient(135deg, #1565C0 0%, #42A5F5 100%)",
  water: "linear-gradient(180deg, #0288D1 0%, #42A5F5 100%)",
} as const;
