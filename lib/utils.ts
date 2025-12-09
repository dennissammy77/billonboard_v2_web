import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import { AuthTokenPayload } from '@/types/user';

const cookies = new Cookies();

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx and tailwind-merge for optimal class handling
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency to KES
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
  }).format(amount);
}

/**
 * Truncate text with ellipsis
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

// ============ Cookie & Token Utilities ============

/**
 * Get auth token from cookies
 */
export function getToken(): string | undefined {
  return cookies.get('user_token1');
}

/**
 * Save auth token to cookies
 */
export function setToken(token: string, options?: { maxAge?: number }): void {
  cookies.set('user_token1', token, {
    path: '/',
    maxAge: options?.maxAge || 60 * 60 * 24 * 7, // 7 days default
    sameSite: 'lax',
  });
}

/**
 * Remove auth token from cookies
 */
export function removeToken(): void {
  cookies.remove('user_token1', { path: '/' });
}

/**
 * Decode JWT token
 */
export function decodeToken(token: string): AuthTokenPayload | null {
  try {
    return jwtDecode<AuthTokenPayload>(token);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token: string): boolean {
  const decoded = decodeToken(token);
  if (!decoded) return true;

  const currentTime = Date.now() / 1000;
  return decoded.exp < currentTime;
}

/**
 * Get dashboard route based on account type
 */
export function getDashboardRoute(accountType: string, userId: string) {
  switch (accountType) {
    case 'client':
      return `/dashboard/client?uid=${userId}`;
    case 'footsoldier':
      return `/dashboard/footsoldier?uid=${userId}`;
    case 'agency':
      return `/dashboard/agency?uid=${userId}`;
    case 'admin':
      return `/dashboard/admin?uid=${userId}`;
    default:
      return '/';
  }
}
