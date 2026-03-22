import { AttendanceStatus } from './enums/attendance-status';
import { PatientResponse } from './patient';

export interface GenerateAttendanceRequest {
  patientId: number;
}

export interface AttendanceResponse {
  id: number;
  sequentialNumber: number;
  patientId: number;
  arrivalDateTime: string;
  status: AttendanceStatus;
  patient?: PatientResponse;
}
