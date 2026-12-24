import { type IAuthTokens } from '@/types/auth';
import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { authStorage } from '../AuthStorage';
import type { IHttpClient } from './httpClient';

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const axiosInterface = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // headers: { "Content-Type": "application/json" },
});

axiosInterface.interceptors.request.use((config) => {
  const authToken = authStorage.get('accessToken');
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

axiosInterface.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string }>) => {
    const message = error.response?.data?.message ?? "Unexpected error";
    const originalRequest = error.config as RetryConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/")
    ) {
      return Promise.reject(new Error(message))
    }
    const refreshToken = authStorage.get('refreshToken');
    if (!refreshToken) {
      authStorage.clear();
      return Promise.reject(new Error(message));
    }

    try {
      originalRequest._retry = true;
      const { data } = await axios.post<any, { data: IAuthTokens }, Pick<IAuthTokens, 'refreshToken'>>(
        '/auth/refresh',
        { refreshToken: refreshToken as string },
        { baseURL: import.meta.env.VITE_API_URL }
      );
      authStorage.set([
        ['accessToken', data.accessToken],
        ['refreshToken', data.refreshToken],
      ]);
      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return axiosInterface(originalRequest);
    } catch {
      authStorage.clear();
      return Promise.reject(new Error(message))
    }

  },
);



export const httpClient: IHttpClient = {
  async get(url, config) {
    const { data } = await axiosInterface.get(url, config);
    return data;
  },

  async put(url, reqData, config) {
    const { data } = await axiosInterface.put(url, reqData, config);
    return data;
  },
  async post(url, reqData, config) {
    const { data } = await axiosInterface.post(url, reqData, config);
    return data;
  },
  async patch(url, reqData, config) {
    const { data } = await axiosInterface.patch(url, reqData, config);
    return data;
  },
  async delete(url, config) {
    const { data } = await axiosInterface.delete(url, config);
    return data;
  },

}