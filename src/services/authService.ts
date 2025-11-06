// services/authService.ts
import api from "../utils/api";

export interface LoginPayload {
  email: string;
  password: string;
}
export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const res = await api.post("/auth/login", payload);
  return res.data;
}

export async function register(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await api.post("/auth/register", payload);
  return res.data;
}

export async function fetchProfile() {
  const res = await api.get("/auth/profile"); // optional backend endpoint to fetch current user
  return res.data;
}
