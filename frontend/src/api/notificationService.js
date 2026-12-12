import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const notificationService = {
  async getNotifications() {
    try {
      const response = await axiosClient.get('/notifications');
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getNotifications();
      }
      throw error;
    }
  },

  async markAsRead(id) {
    try {
      const response = await axiosClient.patch(`/notifications/${id}/read`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.markNotificationRead(id);
      }
      throw error;
    }
  },

  async markAllAsRead() {
    try {
      const response = await axiosClient.post('/notifications/mark-all-read');
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.markAllNotificationsRead();
      }
      throw error;
    }
  }
};
