import apiClient from './api';

export const reviewService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/reviews/', { params: { skip, limit } });
    return response.data;
  },

  getById: async (reviewId: string) => {
    const response = await apiClient.get(`/reviews/${reviewId}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/reviews/', data);
    return response.data;
  },

  update: async (reviewId: string, data: any) => {
    const response = await apiClient.put(`/reviews/${reviewId}`, data);
    return response.data;
  },

  delete: async (reviewId: string) => {
    await apiClient.delete(`/reviews/${reviewId}`);
  },
};

export const commentService = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await apiClient.get('/comments/', { params: { skip, limit } });
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/comments/', data);
    return response.data;
  },

  update: async (commentId: string, data: any) => {
    const response = await apiClient.put(`/comments/${commentId}`, data);
    return response.data;
  },

  delete: async (commentId: string) => {
    await apiClient.delete(`/comments/${commentId}`);
  },
};

export const reviewLikeService = {
  create: async (userId: string, reviewId: string) => {
    const response = await apiClient.post('/review-likes/', {
      user_id: userId,
      review_id: reviewId,
    });
    return response.data;
  },

  delete: async (userId: string, reviewId: string) => {
    await apiClient.delete(`/review-likes/${userId}/${reviewId}`);
  },
};

export const commentLikeService = {
  create: async (userId: string, commentId: string) => {
    const response = await apiClient.post('/comment-likes/', {
      user_id: userId,
      comment_id: commentId,
    });
    return response.data;
  },

  delete: async (userId: string, commentId: string) => {
    await apiClient.delete(`/comment-likes/${userId}/${commentId}`);
  },
};
