import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const studentService = {
  async getStudents(params = {}) {
    try {
      const response = await axiosClient.get('/students', { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getStudents(params);
      }
      throw error;
    }
  },

  async getStudentById(id) {
    try {
      const response = await axiosClient.get(`/students/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getStudentById(id);
      }
      throw error;
    }
  },

  async updateProfile(id, profileData) {
    try {
      const response = await axiosClient.put(`/students/${id}`, profileData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.updateProfile(id, profileData);
      }
      throw error;
    }
  },

  async getRecommendedTeammates() {
    try {
      const response = await axiosClient.get('/students/recommended');
      return response.data;
    } catch (error) {
      if (!error.response) {
        const all = mockStorage.getStudents();
        const current = mockStorage.getCurrentUser();
        // Return top matched students excluding self
        return all.filter((s) => s.id !== current?.id).slice(0, 3);
      }
      throw error;
    }
  }
};
