import { axiosInstance } from "./axios";
import {
  LoginRequest,
  SignupRequest,
  ApiResponse,
} from "../types";

export const authService = {
  async login(
    email: string,
    password: string,
  ): Promise<string> {
    const response = await axiosInstance.post<ApiResponse<{ token: string }>>(
      '/auth/login',
      { email, password } as LoginRequest
    );
    return response.data.data.token;
  },

  async signup(
    email: string,
    password: string,
  ): Promise<string> {
    const response = await axiosInstance.post<ApiResponse<void>>(
      '/auth/register',
      { email, password } as SignupRequest
    );
    return response.data.message;
  },
};