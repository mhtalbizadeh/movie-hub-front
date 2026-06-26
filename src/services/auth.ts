import apiClient from './api';

export interface UserCreate {
  username: string;
  email: string;
  password: string;
  bio?: string;
  avatar_url?: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: any;
}

export const authService = {
  register: async (data: UserCreate): Promise<TokenResponse> => {
    const response = await apiClient.post('/users/register', data);
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  login: async (data: UserLogin): Promise<TokenResponse> => {
    const response = await apiClient.post('/users/login', data);
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};
