import { AttendanceResponse } from "./attendance";
import { PatientResponse } from "./patient";

export interface RegistrationResult {
  patient: PatientResponse;
  attendance?: AttendanceResponse;
}
