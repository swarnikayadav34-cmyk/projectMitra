import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const authService = {
  async login(credentials) {
    try {
      const response = await axiosClient.post('/auth/login', credentials);
      if (response.data.token) {
        localStorage.setItem('pm_auth_token', response.data.token);
        localStorage.setItem('pm_current_user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      if (!error.response) {
        // Fallback to mock storage during offline/dev mode
        console.info('[ProjectMitra API] Backend offline, utilizing mock authentication.');
        const result = mockStorage.login(credentials.email, credentials.password);
        return result;
      }
      throw error;
    }
  },

  async register(userData) {
    try {
      const response = await axiosClient.post('/auth/register', userData);
      if (response.data.token) {
        localStorage.setItem('pm_auth_token', response.data.token);
        localStorage.setItem('pm_current_user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      if (!error.response) {
        console.info('[ProjectMitra API] Backend offline, registering via mock storage.');
        const result = mockStorage.register(userData);
        return result;
      }
      throw error;
    }
  },

  async forgotPassword(email) {
    try {
      const response = await axiosClient.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      if (!error.response) {
        console.info('[ProjectMitra API] Backend offline, simulating password reset.');
        return { success: true, message: `Password reset link sent to ${email}` };
      }
      throw error;
    }
  },

  async getCurrentUser() {
    try {
      const response = await axiosClient.get('/auth/me');
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getCurrentUser();
      }
      throw error;
    }
  },

  logout() {
    mockStorage.clearAuth();
    try {
      axiosClient.post('/auth/logout').catch(() => {});
    } catch {
      // ignore
    }
  }
};
