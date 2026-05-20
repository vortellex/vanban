import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const apiClient = axios.create({
  baseURL: '/api',
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (email: string, username: string, password: string) =>
    apiClient.post('/auth/register', { email, username, password }),
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
};

export const userAPI = {
  searchByEmail: (email: string) =>
    apiClient.get('/users/search', { params: { email } }),
};

export const projectAPI = {
  getProjects: () => apiClient.get('/projects'),
  createProject: (name: string, description: string) =>
    apiClient.post('/projects', { name, description }),
  getProject: (id: string) => apiClient.get(`/projects/${id}`),
  updateProject: (id: string, data: any) => apiClient.put(`/projects/${id}`, data),
  addMember: (projectId: string, userId: string, role: string) =>
    apiClient.post(`/projects/${projectId}/members`, { userId, role }),
};

export const taskAPI = {
  getProjectTasks: (projectId: string) => apiClient.get(`/tasks/project/${projectId}`),
  createTask: (data: any) => apiClient.post('/tasks', data),
  updateTask: (id: string, data: any) => apiClient.put(`/tasks/${id}`, data),
  assignTask: (id: string, assigneeId: string | null) =>
    apiClient.patch(`/tasks/${id}/assign`, { assigneeId }),
};

export const commentAPI = {
  getTaskComments: (taskId: string) => apiClient.get(`/comments/task/${taskId}`),
  createComment: (taskId: string, content: string) =>
    apiClient.post('/comments', { taskId, content }),
  updateComment: (id: string, content: string) =>
    apiClient.put(`/comments/${id}`, { content }),
  deleteComment: (id: string) => apiClient.delete(`/comments/${id}`),
};

export default apiClient;
