import axiosClient from './axiosClient';
import { mockStorage } from '../mock/mockStorage';

export const projectService = {
  async getProjects(params = {}) {
    try {
      const response = await axiosClient.get('/projects', { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getProjects(params);
      }
      throw error;
    }
  },

  async getProjectById(id) {
    try {
      const response = await axiosClient.get(`/projects/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getProjectById(id);
      }
      throw error;
    }
  },

  async createProject(projectData) {
    try {
      const response = await axiosClient.post('/projects', projectData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.createProject(projectData);
      }
      throw error;
    }
  },

  async getRecommendedProjects() {
    try {
      const response = await axiosClient.get('/projects/recommended');
      return response.data;
    } catch (error) {
      if (!error.response) {
        const all = mockStorage.getProjects();
        return all.slice(0, 3);
      }
      throw error;
    }
  },

  async generateAiIdeas(domain, technologies, difficulty) {
    try {
      const response = await axiosClient.post('/projects/generate-ai-ideas', {
        domain,
        technologies,
        difficulty
      });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockStorage.getAiIdeas(domain, technologies, difficulty);
      }
      throw error;
    }
  }
};
