import { apiClient } from '@/api/client';

export interface BoardUser {
  id: string;
  name?: string | null;
  email: string;
}

export async function fetchUsers(): Promise<BoardUser[]> {
  const response = await apiClient.get<{ users: BoardUser[] }>('/users');
  return response.data.users;
}
