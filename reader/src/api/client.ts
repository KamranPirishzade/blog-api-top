import axios from "axios";
import { API_URL } from "@/constants/api.ts";

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});
