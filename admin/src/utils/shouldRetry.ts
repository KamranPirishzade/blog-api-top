import axios from "axios";

const MAX_RETRIES = 3;

export function shouldRetry(failureCount: number, error: unknown) {
  const status = axios.isAxiosError(error) ? error.response?.status : undefined;
  if (status && status < 500) return false;
  return failureCount < MAX_RETRIES;
}
