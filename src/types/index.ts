export type TriageLevel = 1 | 2 | 3 | 4 | 5;
export type PatientStatus = 'waiting' | 'in-consultation' | 'discharged';

export interface ITranslations {
  es: string;
  en: string;
  de: string;
  ru: string;
}

export interface IPatient {
  _id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  contactNumber: string;
  allergies?: string;
  medications?: string;
  mainSymptom: string;
  symptomDuration: string;
  painLevel: number;
  dynamicAnswers: Record<string, string>;
  triageLevel: TriageLevel;
  triageReasoning: string;
  translatedReasoning?: ITranslations;
  clinicalSummary?: ITranslations;
  status: PatientStatus;
  createdAt: string;
}
