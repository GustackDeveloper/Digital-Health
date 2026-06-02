export type TriageLevel = 1 | 2 | 3 | 4 | 5;
export type PatientStatus = 'waiting' | 'in-consultation' | 'discharged';

export interface IPatient {
  _id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  contactNumber: string;
  mainSymptom: string;
  symptomDuration: string;
  painLevel: number;
  dynamicAnswers: Record<string, string>;
  triageLevel: TriageLevel;
  triageReasoning: string;
  status: PatientStatus;
  createdAt: string;
}
