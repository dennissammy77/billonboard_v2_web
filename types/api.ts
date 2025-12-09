export interface ApiResponse<T = any> {
  data: T;
  error?: boolean;
  message?: string;
}

export interface ApiError {
  error: true;
  message: string;
  status?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
