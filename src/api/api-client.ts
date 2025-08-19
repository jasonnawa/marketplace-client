import axios from "axios";
import { useAuthStore } from "./stores/auth-store";
const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;

const client = axios.create({
  baseURL: BASE_API_URL, 
  withCredentials: true,
});

client.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export default client;
