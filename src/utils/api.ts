import { ApiResponse, Cafe, Nomination, LeaderboardItem } from '../types';

const API_BASE_URL = '/api';

// Utility function to make API requests
export const apiRequest = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
};

// API functions
export const getCafes = async (): Promise<{ cafes: Cafe[] }> => {
  return apiRequest<{ cafes: Cafe[] }>('/cafes');
};

export const getNominations = async (status?: string): Promise<{ nominations: Nomination[] }> => {
  const endpoint = status ? `/nominations?status=${status}` : '/nominations';
  return apiRequest<{ nominations: Nomination[] }>(endpoint);
};

export const getLeaderboard = async (): Promise<{ leaderboard: LeaderboardItem[] }> => {
  return apiRequest<{ leaderboard: LeaderboardItem[] }>('/leaderboard');
};

export const submitNomination = async (formData: FormData): Promise<ApiResponse<any>> => {
  return apiRequest<ApiResponse<any>>('/nominations', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
};

export const approveNomination = async (nominationId: number): Promise<ApiResponse<any>> => {
  return apiRequest<ApiResponse<any>>(`/nominations/${nominationId}/approve`, {
    method: 'POST',
  });
};

export const rejectNomination = async (nominationId: number): Promise<ApiResponse<any>> => {
  return apiRequest<ApiResponse<any>>(`/nominations/${nominationId}/reject`, {
    method: 'POST',
  });
};
