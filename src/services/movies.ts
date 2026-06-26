import apiClient from './api';

export const movieService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/movies/', { params: { skip, limit } });
    return response.data;
  },

  getById: async (movieId: string) => {
    const response = await apiClient.get(`/movies/${movieId}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/movies/', data);
    return response.data;
  },

  update: async (movieId: string, data: any) => {
    const response = await apiClient.put(`/movies/${movieId}`, data);
    return response.data;
  },

  delete: async (movieId: string) => {
    await apiClient.delete(`/movies/${movieId}`);
  },
};

export const genreService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/genres/', { params: { skip, limit } });
    return response.data;
  },

  getById: async (genreId: number) => {
    const response = await apiClient.get(`/genres/${genreId}`);
    return response.data;
  },
};

export const personService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/persons/', { params: { skip, limit } });
    return response.data;
  },

  getById: async (personId: string) => {
    const response = await apiClient.get(`/persons/${personId}`);
    return response.data;
  },
};

export const ratingService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/ratings/', { params: { skip, limit } });
    return response.data;
  },

  create: async (userId: string, movieId: string, rating: number) => {
    const response = await apiClient.post('/ratings/', {
      user_id: userId,
      movie_id: movieId,
      rating,
    });
    return response.data;
  },

  update: async (ratingId: string, rating: number) => {
    const response = await apiClient.put(`/ratings/${ratingId}`, { rating });
    return response.data;
  },

  delete: async (ratingId: string) => {
    await apiClient.delete(`/ratings/${ratingId}`);
  },
};
