import apiClient from './client';
import { Billboard, Advertisement } from '@/types/billboard';

export async function getBillboards(page?: number | null, query?: string): Promise<Billboard[]> {
  try {
    const response = await apiClient.get(`/api/billboards/all?page=${page}&query=${query}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching billboards:', error);
    return [];
  }
}

export async function getBillboardsAdmin(page: number = 1): Promise<Billboard[]> {
  try {
    const response = await apiClient.get(`/api/billboards/all/admin?page=${page}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching admin billboards:', error);
    return [];
  }
}

export async function getAdvertisements(): Promise<Advertisement[]> {
  try {
    const response = await apiClient.get('/api/billboards/board/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching advertisements:', error);
    return [];
  }
}

