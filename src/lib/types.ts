
export interface Message {
  id: string; 
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  rawAiResponse?: string; 
  isFinalDiagnosis?: boolean;
  diagnosticSummary?: string;
  possibleConditions?: Array<{ condition: string; probabilityText: string }>;
  recommendedSpecialist?: string;
  disclaimer?: string;
  isSystem?: boolean; 
}

export interface Allergy {
  id: number;
  user_id: string;
  name: string;
  severity?: string;
  reaction?: string;
  recorded_date?: string;
}

export interface Condition {
  id: number;
  user_id: string;
  name: string;
  diagnosis_date?: string;
  status?: string;
}

export interface Medication {
  id: number;
  user_id: string;
  name: string;
  dosage?: string;
  frequency?: string;
  start_date?: string;
}

export interface Vaccination {
  id: number;
  user_id: string;
  name: string;
  date_administered?: string;
  series?: string;
}

export interface MedicalReport {
  id: number;
  user_id: string;
  name: string;
  date?: string;
  type?: string;
  file_url?: string;
}

export interface Appointment {
  id: number;
  patient_id: string;
  doctor_id: string;
  appointment_datetime: string;
  type?: string;
  status?: string;
  notes?: string;
  profiles?: {
    full_name: string;
  }
}

export interface Prescription {
  id: number;
  patient_id: string;
  doctor_id: string;
  medication: string;
  dosage?: string;
  frequency?: string;
  date_issued: string;
  status?: string;
  doctor_notes?: string;
   profiles?: {
    full_name: string;
  }
}

export interface PatientProfile {
  id: string;
  full_name: string;
  role: 'patient' | 'doctor' | 'admin' | 'hospital';
  updated_at?: string;
  // Patient specific details can be fetched from other tables
}
