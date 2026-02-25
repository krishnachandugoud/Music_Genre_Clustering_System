import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const api = {
  // Songs
  getAllSongs: (limit = 100) => apiClient.get(`/songs/all?limit=${limit}`),
  searchSongs: (query, limit = 20) => apiClient.get(`/songs/search?q=${query}&limit=${limit}`),
  getSongDetails: (songId) => apiClient.get(`/songs/${songId}`),

  // Recommendations
  getRecommendations: (songId, n = 5) => apiClient.get(`/recommendations/${songId}?n=${n}`),

  // Clusters
  getAllClusters: () => apiClient.get('/clusters/all'),
  getClusterDetails: (clusterId) => apiClient.get(`/clusters/${clusterId}`),

  // Features
  getFeaturesAnalysis: () => apiClient.get('/features/analysis'),

  // Stats
  getOverallStats: () => apiClient.get('/stats/overall'),

  // Visualization
  getVisualizationData: () => apiClient.get('/visualization/clusters'),
};

export default api;
