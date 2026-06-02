import mongoose, { Schema, Document } from 'mongoose';
import { PatientStatus, TriageLevel } from '@/types';

export interface IPatientModel extends Document {
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  contactNumber: string;
  mainSymptom: string;
  symptomDuration: string;
  painLevel: number; // 1-10
  dynamicAnswers: Record<string, string>;
  triageLevel: TriageLevel; // 1: Resuscitation, 2: Emergency, 3: Urgent, 4: Less Urgent, 5: Non Urgent
  triageReasoning: string;
  status: PatientStatus; // 'waiting', 'in-consultation', 'discharged'
  createdAt: Date;
}

const PatientSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  contactNumber: { type: String, required: true },
  
  // Symptoms & Anamnesis
  mainSymptom: { type: String, required: true },
  symptomDuration: { type: String, required: true },
  painLevel: { type: Number, required: true },
  dynamicAnswers: { type: Schema.Types.Mixed, default: {} },
  
  // Triage Results
  triageLevel: { type: Number, required: true, default: 5 },
  triageReasoning: { type: String, required: true },
  
  // App logic
  status: { type: String, enum: ['waiting', 'in-consultation', 'discharged'], default: 'waiting' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Patient || mongoose.model<IPatientModel>('Patient', PatientSchema);
