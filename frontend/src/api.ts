import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
});

export interface WorkType {
  id: number;
  name: string;
  unit: string;
}

export interface WorkRecord {
  id: number;
  date: string;
  volume: number;
  executorFullName: string;
  workType: WorkType;
}

export const workRecordsApi = {
  getAll: (sort: 'ASC' | 'DESC' = 'DESC') => 
    api.get<WorkRecord[]>(`/work-records?sort=${sort}`),
  create: (data: any) => api.post<WorkRecord>('/work-records', data),
  update: (id: number, data: any) => api.put<WorkRecord>(`/work-records/${id}`, data),
  delete: (id: number) => api.delete(`/work-records/${id}`),
};

export const workTypesApi = {
  getAll: () => api.get<WorkType[]>('/work-types'),
};
