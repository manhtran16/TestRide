import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9999';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const login = async (username, password) => {
  try {
    const { data } = await api.get(`/users?username=${username}&password=${password}`);
    return data[0] || null;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const register = async (userData) => {
  const { data } = await api.post('/users', {
    ...userData,
    role: 'user',
    createdAt: new Date().toISOString()
  });
  return data;
};

export const getQuestions = async (licenseType) => {
  const { data } = await api.get(`/questions?licenseType=${licenseType}`);
  console.log("Số lượng câu hỏi nhận được:", data.length);

  return data;
};

export const createQuestion = async (question) => {
  const { data } = await api.post('/questions', question);
  return data;
};

export const updateQuestion = async (id, question) => {
  const { data } = await api.put(`/questions/${id}`, question);
  return data;
};

export const deleteQuestion = async (id) => {
  await api.delete(`/questions/${id}`);
};

export const getFixedExams = async (licenseType) => {
  const { data } = await api.get(`/fixedExams?licenseType=${licenseType}`);
  return data;
};

export const saveExamResult = async (result) => {
  const { data } = await api.post('/examResults', result);
  return data;
};

export const getUserExamResults = async (userId) => {
  const { data } = await api.get(`/examResults?userId=${userId}&_sort=createdAt&_order=desc`);
  return data;
};

export const getAllExamResults = async () => {
  const { data } = await api.get('/examResults');
  return data;
};

export const getUsers = async () => {
  const { data } = await api.get('/users');
  return data;
};

export const updateUser = async (id, userData) => {
  const { data } = await api.put(`/users/${id}`, userData);
  return data;
};

export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};

export const getLicenseTypes = async () => {
  const { data } = await api.get('/licenseTypes');
  return data;
};

export default api;
