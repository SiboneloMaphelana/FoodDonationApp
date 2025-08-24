// Color constants used throughout the app
export const COLORS = {
  // Primary colors
  primary: '#007AFF',
  secondary: '#6C757D',
  
  // Status colors
  success: '#28A745',
  warning: '#FD7E14',
  danger: '#DC3545',
  info: '#17A2B8',
  
  // Text colors
  textPrimary: '#212529',
  textSecondary: '#6C757D',
  textMuted: '#ADB5BD',
  textLight: '#FFFFFF',
  
  // Background colors
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceSecondary: '#F8F9FA',
  
  // Border colors
  border: '#DEE2E6',
  borderLight: '#E9ECEF',
  
  // Status-specific colors
  available: '#28A745',
  claimed: '#FD7E14',
  completed: '#6C757D',
  pending: '#FD7E14',
  confirmed: '#007AFF',
  cancelled: '#DC3545',
} as const;

export type ColorKey = keyof typeof COLORS;