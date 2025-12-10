import { Billboard } from './billboard';

export interface User {
  _id: string;
  email: string;
  account_type: 'client' | 'agency' | 'footsoldier' | 'admin';
  verification_status: boolean;
  verified_email_status: boolean;
  account_suspension_status: boolean;
  first_name?: string;
  last_name?: string;
  user_name?: string;
  mobile?: string;
  address?: string;
  gender?: string;
  position?: string;
  company_name?: string;
  company_email?: string;
  company_mobile?: string;
  company_address?: string;
  profile_photo_url?: string;
  saved_billboards?: Billboard[] | string[];
  created_at?: string;
  updated_at?: string;
}

export interface AuthTokenPayload {
  email: string;
  account_type: string;
  exp: number;
  iat: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  account_type: 'client' | 'agency' | 'footsoldier';
  phone_number?: string;
}
