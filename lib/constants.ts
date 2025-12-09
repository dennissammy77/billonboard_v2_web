// API Base URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

// Mapbox Token
export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

// App Routes
export const ROUTES = {
  HOME: '/',
  AUTH: {
    SIGNIN: '/auth/signin',
    SIGNUP: '/auth/signup',
    PASSWORD_RESET: '/auth/password-reset',
    VERIFY_CODE: '/auth/password-reset/verify-code',
    NEW_PASSWORD: '/auth/password-reset/new',
  },
  BILLBOARDS: {
    ALL: '/billboards/all',
    DETAIL: (id: string) => `/billboards/board?id=${id}`,
  },
  AGENCIES: {
    ALL: '/agencies/all',
    DETAIL: (id: string) => `/agencies/agency?id=${id}`,
  },
  DASHBOARD: {
    CLIENT: '/dashboard/client',
    AGENCY: '/dashboard/agency',
    FOOTSOLDIER: '/dashboard/footsoldier',
    ADMIN: '/dashboard/admin',
  },
  PRICING: '/pricing',
  TERMS: '/terms',
} as const;

// Account Types
export const ACCOUNT_TYPES = {
  CLIENT: 'client',
  AGENCY: 'agency',
  FOOTSOLDIER: 'footsoldier',
  ADMIN: 'admin',
} as const;

// Brand Colors
export const COLORS = {
  PRIMARY: '#3874FF',
  SECONDARY: '#05232e',
} as const;
