import axios from "axios";
import { apiClient } from "@/api/client.ts";
import { API_ENDPOINTS } from "@/constants/api.ts";
import type { LoginInput, RegisterInput } from "@/schemas/auth.ts";
import type { User } from "@/types/user.ts";

export async function getMe() {
  try {
    const { data } = await apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
}

export async function login(input: LoginInput) {
  const { data } = await apiClient.post<{ user: User }>(
    API_ENDPOINTS.AUTH.LOGIN,
    input,
  );
  return data.user;
}

export async function register(input: RegisterInput) {
  const { data } = await apiClient.post<User>(API_ENDPOINTS.AUTH.SIGNUP, input);
  return data;
}

export async function logout() {
  await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
}
