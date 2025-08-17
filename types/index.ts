// Navigation types
export type RootStackParamList = {
  index: undefined;
  'main-menu': undefined;
  institutional: undefined;
  'web-search': undefined;
  'messages/index': undefined;
  'messages/form': undefined;
  'messages/display': undefined;
};

// User data types
export interface PersonData {
  name: string;
  lastName: string;
  age: string;
  timestamp: string;
  id?: string;
}

// Menu item types
export interface MenuItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
}

// Component prop types
export interface BaseComponentProps {
  children?: React.ReactNode;
  style?: any;
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Storage types
export interface StorageItem {
  key: string;
  value: any;
  timestamp?: string;
}

// Form validation types
export interface ValidationError {
  field: string;
  message: string;
}

export interface FormState {
  isValid: boolean;
  errors: ValidationError[];
  isDirty: boolean;
}

// Theme types
export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  border: string;
}

// Screen orientation types
export type Orientation = 'portrait' | 'landscape';

// Loading states
export interface LoadingState {
  isLoading: boolean;
  loadingText?: string;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}