import apiClient from './client';
import { Agency } from '@/types/agency';

export async function getAgencies(): Promise<Agency[]> {
  try {
    const response = await apiClient.get('/api/clients/agencies');
    return response.data;
  } catch (error) {
    console.error('Error fetching agencies:', error);
    return [];
  }
}

export async function getAgencyById(id: string): Promise<Agency | null> {
  try {
    const response = await apiClient.get(`/api/clients/agencies/user?query=${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching agency:', error);
    return null;
  }
}
