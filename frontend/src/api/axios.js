
import axios from "axios";

const API = axios.create({
  baseURL: `http://${window.location.hostname}:5000/api`,
});

// Automatically attach admin token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
