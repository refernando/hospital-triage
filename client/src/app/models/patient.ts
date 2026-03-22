import { Gender } from './enums/gender';

export interface CreatePatientRequest {
  name: string;
  phone: string;
  gender: Gender;
  email: string;
}

export interface UpdatePatientRequest {
  name: string;
  phone: string;
  gender: Gender;
  email: string;
}

export interface PatientResponse {
  id: number;
  name: string;
  phone: string;
  gender: Gender;
  email: string;
}
