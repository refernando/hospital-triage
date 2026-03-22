import { MedicalSpecialty } from './enums/medical-specialty';

export interface RegisterTriageRequest {
  attendanceId: number;
  symptoms: string;
  bloodPressure: string;
  weight: number;
  height: number;
  specialty: MedicalSpecialty;
}

export interface TriageResponse {
  id: number;
  attendanceId: number;
  symptoms: string;
  bloodPressure: string;
  weight: number;
  height: number;
  specialty: MedicalSpecialty;
}
