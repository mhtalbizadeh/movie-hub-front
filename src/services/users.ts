import apiClient from './api';

export const userService = {
  getById: async (userId: string) => {
    const response = await apiClient.get(`/users/${userId}`);
    return response.data;
  },

  getMe: async () => {
    const response = await apiClient.get('/users/');
    return response.data;
  },

  update: async (data: any) => {
    const response = await apiClient.put('/users/me', data);
    return response.data;
  },

  delete: async () => {
    await apiClient.delete('/users/me');
  },
};

export const followService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/follows/', { params: { skip, limit } });
    return response.data;
  },

  create: async (followingId: string) => {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const response = await apiClient.post('/follows/', {
      follower_id: currentUser.id,
      following_id: followingId,
    });
    return response.data;
  },

  delete: async (followerId: string, followingId: string) => {
    await apiClient.delete(`/follows/${followerId}/${followingId}`);
  },
};

export const userMovieService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/user-movies/', { params: { skip, limit } });
    return response.data;
  },

  create: async (userId: string, movieId: string, status: string, notes?: string) => {
    const response = await apiClient.post('/user-movies/', {
      user_id: userId,
      movie_id: movieId,
      status,
      notes,
    });
    return response.data;
  },

  update: async (userMovieId: string, data: any) => {
    const response = await apiClient.put(`/user-movies/${userMovieId}`, data);
    return response.data;
  },

  delete: async (userMovieId: string) => {
    await apiClient.delete(`/user-movies/${userMovieId}`);
  },
};

export const activityFeedService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/activity-feeds/', { params: { skip, limit } });
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/activity-feeds/', data);
    return response.data;
  },
};
