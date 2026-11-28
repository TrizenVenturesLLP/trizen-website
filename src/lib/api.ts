const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV
    ? 'http://localhost:5000'
    : 'https://trizen-careers-backend.llp.trizenventures.com');

export const API_ENDPOINTS = {
  PROJECT_ENQUIRIES: `${API_BASE_URL}/api/v1/project-enquiries`,
};
