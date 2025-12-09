import apiClient from './client';
import Cookies from 'universal-cookie';

const cookies = new Cookies();

/**
 * Sign in user
 * Endpoint: POST /api/auth/signin
 */
export async function signIn(payload: { email: string; password: string }) {
  const result = await apiClient.post('/api/auth/signin', payload);

  if (result?.status === 301) {
    return result;
  } else {
    cookies.set('user_token1', result?.data, { path: '/' });
    return result;
  }
}

/**
 * Sign up new client
 * Endpoint: POST /api/auth/signup/client
 */
export async function signUp(payload: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  account_type: string;
  phone_number?: string;
}) {
  const result = await apiClient.post('/api/auth/signup/client', payload);

  if (result?.status === 201) {
    return result;
  } else {
    cookies.set('user_token1', result?.data, { path: '/' });
    return result;
  }
}

/**
 * Send OTP code to user email for password reset
 * Endpoint: GET /api/auth/password/code/{email}
 */
export async function sendOTPCodeToUser(email: string) {
  const result = await apiClient.get(`/api/auth/password/code/${email}`);

  if (result?.data?.error) {
    return result;
  } else {
    cookies.set('reset_code_token', result?.data.token, { path: '/' });
    return result;
  }
}

/**
 * Reset user password to new password
 * Endpoint: PUT /api/auth/password/new/{email}
 * Requires reset_code_token in Authorization header
 */
export async function userPasswordResetToNew(data: { password: string }, email: string) {
  const codeToken = cookies.get('reset_code_token');

  const result = await apiClient.put(`/api/auth/password/new/${email}`, data, {
    headers: {
      'Authorization': `Bearer ${codeToken}`
    }
  });

  if (result?.data?.error) {
    return result;
  } else {
    cookies.remove('user_token1', { path: '/' });
    cookies.remove('reset_code_token', { path: '/' });
    return result;
  }
}
