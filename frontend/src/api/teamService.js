import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const teamService = {
  async getMyTeams() {
    try {
      const response = await axiosClient.get('/teams');
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getTeams();
      }
      throw error;
    }
  },

  async getTeamById(id) {
    try {
      const response = await axiosClient.get(`/teams/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getTeamById(id);
      }
      throw error;
    }
  },

  async addTask(teamId, taskData) {
    try {
      const response = await axiosClient.post(`/teams/${teamId}/tasks`, taskData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.addTaskToTeam(teamId, taskData);
      }
      throw error;
    }
  },

  async updateTaskStatus(teamId, taskId, status) {
    try {
      const response = await axiosClient.patch(`/teams/${teamId}/tasks/${taskId}/status`, { status });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.updateTaskStatus(teamId, taskId, status);
      }
      throw error;
    }
  }
};
