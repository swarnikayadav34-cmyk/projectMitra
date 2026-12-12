import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const applicationService = {
  async getApplications() {
    try {
      const response = await axiosClient.get('/applications');
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getApplications();
      }
      throw error;
    }
  },

  async applyToProject(applicationData) {
    try {
      const response = await axiosClient.post('/applications', applicationData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.applyToProject(applicationData);
      }
      throw error;
    }
  },

  async updateApplicationStatus(applicationId, status) {
    try {
      const response = await axiosClient.patch(`/applications/${applicationId}/status`, { status });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.updateApplicationStatus(applicationId, status);
      }
      throw error;
    }
  }
};
