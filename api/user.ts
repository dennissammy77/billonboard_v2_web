import apiClient from './client';

/**
 * Fetch user by email
 * Endpoint: GET /api/clients/user?query={email}
 */
export async function fetchUser(email: string) {
  const result = await apiClient.get(`/api/clients/user?query=${email}`);
  return result;
}

/**
 * Get all clients
 * Endpoint: GET /api/clients/clients
 */
export async function getClients() {
  const result = await apiClient.get('/api/clients/clients');
  return result;
}

/**
 * Update user/client
 * Endpoint: PUT /api/clients/client/update
 */
export async function updateClient(data: any) {
  const result = await apiClient.put(`/api/clients/client/update`, data);
  return result;
}

/**
 * Delete user/client
 * Endpoint: DELETE /api/clients/client/delete?query={id}
 */
export async function deleteClient(id: string) {
  const result = await apiClient.delete(`/api/clients/client/delete?query=${id}`);
  return result;
}

/**
 * Get all footsoldiers
 * Endpoint: GET /api/clients/footsoldiers
 */
export async function getFootsoldiers() {
  const result = await apiClient.get('/api/clients/footsoldiers');
  return result;
}
