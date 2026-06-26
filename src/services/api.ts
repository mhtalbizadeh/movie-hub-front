import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: { username: string; email: string; password: string; bio?: string; avatar_url?: string }) =>
    apiClient.post('/users/register', data),
  login: (data: { email: string; password: string }) =>
    apiClient.post('/users/login', data),
  getCurrentUser: () =>
    apiClient.get('/users/'),
  updateProfile: (data: Record<string, any>) =>
    apiClient.put('/users/me', data),
  deleteAccount: () =>
    apiClient.delete('/users/me'),
};

export const moviesAPI = {
  getMovies: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/movies/', { params }),
  getMovieById: (id: string) =>
    apiClient.get(`/movies/${id}`),
  createMovie: (data: Record<string, any>) =>
    apiClient.post('/movies/', data),
  updateMovie: (id: string, data: Record<string, any>) =>
    apiClient.put(`/movies/${id}`, data),
  deleteMovie: (id: string) =>
    apiClient.delete(`/movies/${id}`),
  getMovieGenres: (movieId: string) =>
    apiClient.get(`/movies/${movieId}/genres`),
  getMovieCasts: (movieId: string) =>
    apiClient.get(`/movies/${movieId}/casts`),
  getMovieDirectors: (movieId: string) =>
    apiClient.get(`/movies/${movieId}/directors`),
  getMovieRatings: (movieId: string) =>
    apiClient.get(`/movies/${movieId}/ratings`),
  getMovieReviews: (movieId: string) =>
    apiClient.get(`/movies/${movieId}/reviews`),
};

export const genresAPI = {
  getGenres: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/genres/', { params }),
  getGenreById: (id: number) =>
    apiClient.get(`/genres/${id}`),
};

export const personAPI = {
  getPersons: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/persons/', { params }),
  getPersonById: (id: string) =>
    apiClient.get(`/persons/${id}`),
};

export const ratingsAPI = {
  getRatings: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/ratings/', { params }),
  getRatingById: (id: string) =>
    apiClient.get(`/ratings/${id}`),
  createRating: (data: { user_id: string; movie_id: string; rating: number }) =>
    apiClient.post('/ratings/', data),
  updateRating: (id: string, data: { rating: number }) =>
    apiClient.put(`/ratings/${id}`, data),
  deleteRating: (id: string) =>
    apiClient.delete(`/ratings/${id}`),
};

export const reviewsAPI = {
  getReviews: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/reviews/', { params }),
  getReviewById: (id: string) =>
    apiClient.get(`/reviews/${id}`),
  createReview: (data: { user_id: string; movie_id: string; title?: string; content?: string }) =>
    apiClient.post('/reviews/', data),
  updateReview: (id: string, data: { title?: string; content?: string }) =>
    apiClient.put(`/reviews/${id}`, data),
  deleteReview: (id: string) =>
    apiClient.delete(`/reviews/${id}`),
  getReviewComments: (reviewId: string) =>
    apiClient.get(`/reviews/${reviewId}/comments`),
};

export const commentsAPI = {
  getComments: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/comments/', { params }),
  getCommentById: (id: string) =>
    apiClient.get(`/comments/${id}`),
  createComment: (data: { review_id: string; user_id: string; content?: string; parent_id?: string }) =>
    apiClient.post('/comments/', data),
  updateComment: (id: string, data: { content?: string }) =>
    apiClient.put(`/comments/${id}`, data),
  deleteComment: (id: string) =>
    apiClient.delete(`/comments/${id}`),
};

export const listsAPI = {
  getLists: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/lists/', { params }),
  getListById: (id: string) =>
    apiClient.get(`/lists/${id}`),
  createList: (data: { user_id: string; name: string; description?: string; visibility?: string }) =>
    apiClient.post('/lists/', data),
  updateList: (id: string, data: Record<string, any>) =>
    apiClient.put(`/lists/${id}`, data),
  deleteList: (id: string) =>
    apiClient.delete(`/lists/${id}`),
  addMovieToList: (data: { list_id: string; movie_id: string; position?: number }) =>
    apiClient.post('/list-movies/', data),
  removeMovieFromList: (listId: string, movieId: string) =>
    apiClient.delete(`/list-movies/${listId}/${movieId}`),
};

export const userMoviesAPI = {
  getUserMovies: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/user-movies/', { params }),
  getUserMovieById: (id: string) =>
    apiClient.get(`/user-movies/${id}`),
  addMovieToUser: (data: { user_id: string; movie_id: string; status?: string; notes?: string }) =>
    apiClient.post('/user-movies/', data),
  updateUserMovie: (id: string, data: { status?: string; notes?: string }) =>
    apiClient.put(`/user-movies/${id}`, data),
  deleteUserMovie: (id: string) =>
    apiClient.delete(`/user-movies/${id}`),
};

export const followsAPI = {
  getFollows: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/follows/', { params }),
  followUser: (data: { follower_id: string; following_id: string }) =>
    apiClient.post('/follows/', data),
  unfollowUser: (followerId: string, followingId: string) =>
    apiClient.delete(`/follows/${followerId}/${followingId}`),
};

export const notificationsAPI = {
  getNotifications: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/notifications/', { params }),
  getNotificationById: (id: string) =>
    apiClient.get(`/notifications/${id}`),
  updateNotification: (id: string, data: { is_read?: boolean }) =>
    apiClient.put(`/notifications/${id}`, data),
  deleteNotification: (id: string) =>
    apiClient.delete(`/notifications/${id}`),
};

export const activityFeedAPI = {
  getActivityFeed: (params?: { skip?: number; limit?: number }) =>
    apiClient.get('/activity-feeds/', { params }),
  getActivityById: (id: string) =>
    apiClient.get(`/activity-feeds/${id}`),
};

export const reviewLikesAPI = {
  createReviewLike: (data: { user_id: string; review_id: string }) =>
    apiClient.post('/review-likes/', data),
  deleteReviewLike: (userId: string, reviewId: string) =>
    apiClient.delete(`/review-likes/${userId}/${reviewId}`),
};

export const commentLikesAPI = {
  createCommentLike: (data: { user_id: string; comment_id: string }) =>
    apiClient.post('/comment-likes/', data),
  deleteCommentLike: (userId: string, commentId: string) =>
    apiClient.delete(`/comment-likes/${userId}/${commentId}`),
};

export const listLikesAPI = {
  createListLike: (data: { user_id: string; list_id: string }) =>
    apiClient.post('/list-likes/', data),
  deleteListLike: (userId: string, listId: string) =>
    apiClient.delete(`/list-likes/${userId}/${listId}`),
};

export default apiClient;
