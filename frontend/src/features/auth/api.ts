import apiClient from "@/lib/axios";

type LoginRequest = {
  email: string;
  password: string;
};

type LoginResponse = {
  token: string;
  role: string;
  departmentId: number;
};

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("/api/auth/login", data);
  return response.data;
};
