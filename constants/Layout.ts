import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const LAYOUT = {
  // Screen dimensions
  screen: {
    width,
    height,
  },
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
  },
  
  // Border radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 24,
    full: 9999,
  },
  
  // Component heights
  heights: {
    button: 52,
    input: 50,
    header: 60,
    tabBar: 80,
  },
  
  // Common paddings
  padding: {
    screen: 20,
    card: 16,
    section: 24,
  },
  
  // Breakpoints for responsive design
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
  
  // Is device a tablet?
  isTablet: width >= 768,
  
  // Safe margins
  safeMargins: {
    top: 44,
    bottom: 34,
  },
};