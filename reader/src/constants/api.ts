const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("VITE_API_URL is not defined in the environment variables.");
}

export const API_URL = apiUrl;

export const REQUEST_TIMEOUT_MS = 60_000;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  ARTICLES: {
    LIST: "/articles",
    ADMIN_LIST: "/articles/admin",
    DETAIL: "/articles/:id",
    COMMENTS: "/articles/:id/comments",
  },
  COMMENTS: {
    DETAIL: "/comments/:id",
  },
} as const;
