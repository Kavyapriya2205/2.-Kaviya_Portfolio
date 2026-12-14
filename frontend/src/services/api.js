import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export async function submitContactMessage(payload) {
  const response = await apiClient.post('/contact/', payload);
  return response.data;
}

export async function checkApiHealth() {
  const response = await apiClient.get('/health/');
  return response.data;
}
