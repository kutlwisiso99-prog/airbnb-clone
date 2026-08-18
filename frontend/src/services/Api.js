import axios from "axios";

// Set VITE_API_URL in Netlify to the public URL of the deployed backend,
// for example: https://your-api.example.com/api
export const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5001/api"
).replace(/\/$/, "");

const api = axios.create({
  baseURL: apiBaseUrl,
});

export function getImageUrl(imagePath) {
  if (!imagePath) {
    return "https://via.placeholder.com/800x500?text=No+Image";
  }

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  return `${apiBaseUrl.replace(/\/api$/, "")}/${imagePath.replace(/^\//, "")}`;
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
