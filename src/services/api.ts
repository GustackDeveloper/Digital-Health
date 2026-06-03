import axios from 'axios';
import { IPatient, PatientStatus } from '@/types';

const api = axios.create({
  baseURL: '/api',
});

export const getPatients = async (): Promise<IPatient[]> => {
  const { data } = await api.get<{ success: boolean; data: IPatient[] }>('/patients');
  return data.data;
};

export const updatePatientStatus = async (id: string, status: PatientStatus): Promise<IPatient> => {
  const { data } = await api.patch<{ success: boolean; data: IPatient }>(`/patients/${id}`, { status });
  return data.data;
};

export const createPatient = async (patientData: Partial<IPatient>): Promise<IPatient> => {
  const { data } = await api.post<{ success: boolean; data: IPatient }>('/patients', patientData);
  return data.data;
};

export const generateAIQuestions = async (symptom: string, painLevel: number, language: string): Promise<{ questions: {id: string, question: string, type: string}[] }> => {
  const { data } = await api.post('/generate-questions', { symptom, painLevel, language });
  return data;
};
