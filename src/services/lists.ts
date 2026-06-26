import apiClient from './api';

export const listService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/lists/', { params: { skip, limit } });
    return response.data;
  },

  getById: async (listId: string) => {
    const response = await apiClient.get(`/lists/${listId}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/lists/', data);
    return response.data;
  },

  update: async (listId: string, data: any) => {
    const response = await apiClient.put(`/lists/${listId}`, data);
    return response.data;
  },

  delete: async (listId: string) => {
    await apiClient.delete(`/lists/${listId}`);
  },
};

export const listMovieService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/list-movies/', { params: { skip, limit } });
    return response.data;
  },

  create: async (listId: string, movieId: string) => {
    const response = await apiClient.post('/list-movies/', {
      list_id: listId,
      movie_id: movieId,
    });
    return response.data;
  },

  delete: async (listId: string, movieId: string) => {
    await apiClient.delete(`/list-movies/${listId}/${movieId}`);
  },
};

export const listLikeService = {
  create: async (userId: string, listId: string) => {
    const response = await apiClient.post('/list-likes/', {
      user_id: userId,
      list_id: listId,
    });
    return response.data;
  },

  delete: async (userId: string, listId: string) => {
    await apiClient.delete(`/list-likes/${userId}/${listId}`);
  },
};
