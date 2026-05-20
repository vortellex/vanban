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
    register: (email, username, password) => apiClient.post('/auth/register', { email, username, password }),
    login: (email, password) => apiClient.post('/auth/login', { email, password }),
};
export const userAPI = {
    searchByEmail: (email) => apiClient.get('/users/search', { params: { email } }),
};
export const projectAPI = {
    getProjects: () => apiClient.get('/projects'),
    createProject: (name, description) => apiClient.post('/projects', { name, description }),
    getProject: (id) => apiClient.get(`/projects/${id}`),
    updateProject: (id, data) => apiClient.put(`/projects/${id}`, data),
    addMember: (projectId, userId, role) => apiClient.post(`/projects/${projectId}/members`, { userId, role }),
};
export const taskAPI = {
    getProjectTasks: (projectId) => apiClient.get(`/tasks/project/${projectId}`),
    createTask: (data) => apiClient.post('/tasks', data),
    updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
    assignTask: (id, assigneeId) => apiClient.patch(`/tasks/${id}/assign`, { assigneeId }),
};
export const commentAPI = {
    getTaskComments: (taskId) => apiClient.get(`/comments/task/${taskId}`),
    createComment: (taskId, content) => apiClient.post('/comments', { taskId, content }),
    updateComment: (id, content) => apiClient.put(`/comments/${id}`, { content }),
    deleteComment: (id) => apiClient.delete(`/comments/${id}`),
};
export default apiClient;
