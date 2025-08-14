// src/services/userService.ts
import axios, { AxiosInstance } from 'axios';
import { User } from '../types/user.types';

const apiClient: AxiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000
});

export async function fetchAllUsers(): Promise<User[]> {
  const response = await apiClient.get<User[]>('/users');
  return response.data;
}
