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

// GET BY OWNER
export async function getBillboardsByOwner(owner_id: string, acc_type: string): Promise<Billboard[]> {
  try {
    const response = await apiClient.get(`/api/billboards/owner?owner_id=${owner_id}&acc_type=${acc_type}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching billboards by owner:', error);
    return [];
  }
};

export async function getBillboardById(id: string, acc_type: string = 'client'): Promise<Billboard | null> {
  try {
    const response = await apiClient.get(`/api/billboards/billboard?query=${id}&acc_type=${acc_type}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching billboard details:', error);
    return null;
  }
}

export async function toggleSavedBillboard(user_id: string, billboard_id: string): Promise<any> {
  try {
    const response = await apiClient.put('/api/clients/client/save-billboard', { user_id, billboard_id });
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function createBillboard(data: any): Promise<any> {
  try {
    const response = await apiClient.post('/api/billboards/billboard/new', data);
    return response.data;
  } catch (error) {
    console.error('Error creating billboard:', error);
    throw error;
  }
}

export async function updateBillboard(id: string, data: any): Promise<any> {
  try {
    const response = await apiClient.put('/api/billboards/billboard/edit', { id, ...data });
    return response.data;
  } catch (error) {
    console.error('Error updating billboard:', error);
    throw error;
  }
}

export async function createAdvertisement(data: any): Promise<any> {
  try {
    const response = await apiClient.post('/api/billboards/board/new', data);
    return response.data;
  } catch (error) {
    console.error('Error creating advertisement:', error);
    throw error;
  }
}
