import { axiosInstance } from '@/shared/api/axiosInstance';
import { Ad } from '../model/types';

let cachedAds: Ad[] | null = null;
let cacheTime = 0;
const CACHE_TTL = 60_000; // 1 минута кэша

export const adApi = {
  getAll: async (forceRefresh = false): Promise<Ad[]> => {
    const now = Date.now();
    if (!forceRefresh && cachedAds && now - cacheTime < CACHE_TTL) {
      return cachedAds;
    }
    const { data } = await axiosInstance.get<Ad[]>('/ads');
    cachedAds = data;
    cacheTime = now;
    return data;
  },

  getById: async (id: string): Promise<Ad> => {
    if (cachedAds) {
      const found = cachedAds.find((item) => item.id === id);
      if (found) return found;
    }
    const { data } = await axiosInstance.get<Ad>(`/ads/${id}`);
    return data;
  },

  create: async (newAd: Omit<Ad, 'id'>): Promise<Ad> => {
    const { data } = await axiosInstance.post<Ad>('/ads', newAd);
    cachedAds = null; 
    return data;
  },

  update: async (id: string, updatedAd: Partial<Omit<Ad, 'id'>>): Promise<Ad> => {
    const { data } = await axiosInstance.put<Ad>(`/ads/${id}`, updatedAd);
    cachedAds = null;
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/ads/${id}`);
    cachedAds = null;
  },
};
