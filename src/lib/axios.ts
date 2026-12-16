import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { clearCredentials, setCredentials } from "@/store/authSlice";
import { store } from "@/store/store";
import { User } from "@/types/portfolio";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// Attach the in-memory JWT access token to every outgoing API request.
api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Automatically refresh expired access tokens using the HttpOnly refresh cookie.
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const requestUrl = originalRequest?.url ?? "";

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !requestUrl.startsWith("/auth/login") &&
      !requestUrl.startsWith("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const refreshRes = await api.post<{ accessToken: string; user: User }>(
          "/auth/refresh"
        );
        store.dispatch(setCredentials(refreshRes.data));
        originalRequest.headers.Authorization = `Bearer ${refreshRes.data.accessToken}`;
        return api(originalRequest);
      } catch {
        store.dispatch(clearCredentials());
      }
    }

    return Promise.reject(error);
  }
);

interface ApiErrorPayload {
  error?: string;
  details?: { field: string; message: string }[];
}

export function getApiErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiErrorPayload | undefined;
    return data?.details?.[0]?.message || data?.error || fallback;
  }
  return fallback;
}
