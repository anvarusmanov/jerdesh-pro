import { axiosInstance } from '@/shared/api/axiosInstance';
import { Ad } from '../model/types';

export const adApi = {
  getAll: async (): Promise<Ad[]> => {
    const { data } = await axiosInstance.get<Ad[]>('/ads');
    return data;
  },

  getById: async (id: string): Promise<Ad> => {
    const { data } = await axiosInstance.get<Ad>(`/ads/${id}`);
    return data;
  },
};
