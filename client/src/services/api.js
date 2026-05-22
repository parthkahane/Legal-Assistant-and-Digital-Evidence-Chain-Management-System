import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const forgotPassword = (data) => API.post('/auth/forgot-password', data);
export const resetPassword = (token, data) => API.post(`/auth/reset-password/${token}`, data);
export const updateProfile = (data) => API.put('/auth/profile', data);

// Users
export const getUsers = (params) => API.get('/users', { params });
export const getUserStats = () => API.get('/users/stats/dashboard');

// Cases
export const getCases = (params) => API.get('/cases', { params });
export const getCase = (id) => API.get(`/cases/${id}`);
export const createCase = (data) => API.post('/cases', data);
export const updateCase = (id, data) => API.put(`/cases/${id}`, data);
export const approveCase = (id, data) => API.put(`/cases/${id}/approve`, data);
export const uploadDocument = (id, data) => API.post(`/cases/${id}/documents`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getCaseStats = () => API.get('/cases/stats/overview');
export const deleteCase = (id) => API.delete(`/cases/${id}`);

// Hearings
export const getHearings = (params) => API.get('/hearings', { params });
export const getCalendarHearings = () => API.get('/hearings/calendar');
export const createHearing = (data) => API.post('/hearings', data);
export const updateHearing = (id, data) => API.put(`/hearings/${id}`, data);
export const deleteHearing = (id) => API.delete(`/hearings/${id}`);
export const getTodayHearings = () => API.get('/hearings/stats/today');

// FIRs
export const getFIRs = (params) => API.get('/firs', { params });
export const getFIR = (id) => API.get(`/firs/${id}`);
export const createFIR = (data) => API.post('/firs', data);
export const updateFIR = (id, data) => API.put(`/firs/${id}`, data);
export const uploadFIRAttachment = (id, data) => API.post(`/firs/${id}/attachments`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getFIRStats = () => API.get('/firs/stats/overview');

// Evidence
export const getEvidence = (params) => API.get('/evidence', { params });
export const uploadEvidence = (data) => API.post('/evidence', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const verifyEvidence = (id) => API.put(`/evidence/${id}/verify`);
export const deleteEvidence = (id) => API.delete(`/evidence/${id}`);
export const getEvidenceStats = () => API.get('/evidence/stats/overview');

// Judgments
export const getJudgments = (params) => API.get('/judgments', { params });
export const getJudgment = (id) => API.get(`/judgments/${id}`);
export const createJudgment = (data) => API.post('/judgments', data, { headers: { 'Content-Type': 'multipart/form-data' } });

// Notifications
export const getNotifications = (params) => API.get('/notifications', { params });
export const markNotificationRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllNotificationsRead = () => API.put('/notifications/read-all');

export default API;
