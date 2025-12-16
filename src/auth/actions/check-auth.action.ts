import { tesloApi } from '@/api/teslo-api';
import type { AuthResponse } from '../types/auth.response';

export const checkAuthAction = async (): Promise<AuthResponse> => {
  const token = localStorage.getItem('token');

  if (!token) throw new Error('Token no found');

  try {
    const { data } = await tesloApi.get<AuthResponse>('/auth/check-status');
    localStorage.setItem('token', data.token);
    return data;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    localStorage.removeItem('token');
    throw new Error('Token expired or not valid');
  }
};
