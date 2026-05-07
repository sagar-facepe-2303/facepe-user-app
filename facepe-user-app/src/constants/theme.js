/**
 * Theme Constants
 * Centralized design system for colors, spacing, and typography
 * Used across all components for consistent styling
 */

export const Colors = {
  // Primary colors
  primary: '#6B4C9A',
  primaryLight: '#8B6FB8',
  primaryDark: '#4A336A',
  
  // Background colors
  background: '#F5F5F7',
  white: '#FFFFFF',
  cardBackground: '#FFFFFF',
  
  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  textTertiary: '#9B9B9B',
  textLight: '#FFFFFF',
  
  // Accent colors
  accent: '#E8E8F0',
  accentPurple: '#F0E6FF',
  
  // Status colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  
  // Border colors
  border: '#E0E0E0',
  borderLight: '#F0F0F0',
  
  // Shadow colors
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowDark: 'rgba(0, 0, 0, 0.15)',
  
  // Card gradient colors
  cardGradientStart: '#6B4C9A',
  cardGradientEnd: '#8B6FB8',
  cardGradientAlt1: '#2D3436',
  cardGradientAlt2: '#4A69BD',
};

export const Spacing = {
  // Base spacing unit
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Component-specific spacing
  padding: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  },
  
  margin: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  },
  
  // Border radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    round: 100,
  },
};

export const Typography = {
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  // Font weights
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
  
  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
};

export const Shadow = {
  // Shadow styles for cards and elevated elements
  sm: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  
  md: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  lg: {
    shadowColor: Colors.shadowDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  
  card: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 5,
  },
};

export const Layout = {
  // Screen dimensions
  screenWidth: 375,
  screenHeight: 812,
  
  // Card dimensions
  cardWidth: 320,
  cardHeight: 200,
  cardSpacing: 16,
  
  // Safe area insets
  safeAreaPadding: 20,
  
  // Bottom tab bar height
  tabBarHeight: 60,
};

export const Animation = {
  // Animation durations in milliseconds
  fast: 150,
  normal: 300,
  slow: 500,
  
  // Spring animations
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
};

export default {
  Colors,
  Spacing,
  Typography,
  Shadow,
  Layout,
  Animation,
};
