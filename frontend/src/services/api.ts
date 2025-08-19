import axios from 'axios';
import { Photo } from '../types/Photo';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const photoService = {
  getPhotosByCategory: async (category: string): Promise<Photo[]> => {
    const response = await api.get(`/photos/${category}`);
    return response.data;
  },

  uploadPhoto: async (formData: FormData): Promise<Photo> => {
    const response = await api.post('/photos/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deletePhoto: async (id: string): Promise<void> => {
    await api.delete(`/photos/${id}`);
  },
};

export default api;