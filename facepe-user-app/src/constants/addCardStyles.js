/**
 * Add Card Modal Constants
 * Design system for the Add New Card bottom sheet modal
 */

export const Colors = {
  // Primary colors
  primary: '#5000EA',
  primaryLight: '#9C6CFE',
  primaryDark: '#3A00A3',
  
  // Gradient colors for button
  gradientStart: '#9C6CFE',
  gradientEnd: '#5000EA',
  
  // Security badge color
  securityBadge: '#5F15EE',
  
  // Background colors
  background: '#FFFFFF',
  overlay: 'rgba(0, 0, 0, 0.5)',
  inputBackground: '#F5F5F7',
  
  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  textTertiary: '#9B9B9B',
  placeholder: '#C4C4C4',
  
  // Border colors
  border: '#E0E0E0',
  borderLight: '#F0F0F0',
  borderError: '#FF4D4F',
  
  // Security info card
  securityBg: '#F8F7FF',
  
  // Shadow colors
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowDark: 'rgba(0, 0, 0, 0.15)',
};

export const Typography = {
  // Font family
  fontFamily: 'Inter',
  
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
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
};

export const Spacing = {
  // Base spacing unit
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  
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
  },
};

export const Shadow = {
  // Shadow styles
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
  
  button: {
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
};

export default {
  Colors,
  Typography,
  Spacing,
  Shadow,
};
