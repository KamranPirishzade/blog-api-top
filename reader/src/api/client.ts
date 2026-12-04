import axios from "axios";
import { API_ENDPOINTS, API_URL, REQUEST_TIMEOUT_MS } from "@/constants/api.ts";

type UnauthorizedHandler = () => void;

let onUnauthorized: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  onUnauthorized = handler;
}

const PUBLIC_AUTH_ENDPOINTS: string[] = [
  API_ENDPOINTS.AUTH.LOGIN,
  API_ENDPOINTS.AUTH.SIGNUP,
  API_ENDPOINTS.AUTH.ME,
];

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isSessionExpired =
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !PUBLIC_AUTH_ENDPOINTS.includes(error.config?.url ?? "");

    if (isSessionExpired) {
      onUnauthorized?.();
    }

    return Promise.reject(error);
  },
);
