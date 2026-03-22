import { SelectItem } from 'primeng/api';
import { AttendanceStatus } from '../models/enums/attendance-status';
import { Gender } from '../models/enums/gender';
import { MedicalSpecialty } from '../models/enums/medical-specialty';

export const genderOptions: SelectItem[] = [
  { label: 'Feminino', value: Gender.Female },
  { label: 'Masculino', value: Gender.Male },
  { label: 'Outro', value: Gender.Other },
];

const genderLabels: Record<Gender, string> = {
  [Gender.Female]: 'Feminino',
  [Gender.Male]: 'Masculino',
  [Gender.Other]: 'Outro',
};

export function getGenderLabel(gender: Gender): string {
  return genderLabels[gender] ?? 'Desconhecido';
}

export const medicalSpecialtyOptions: SelectItem[] = [
  { label: 'Clínica Geral', value: MedicalSpecialty.GeneralPractice },
  { label: 'Pediatria', value: MedicalSpecialty.Pediatrics },
  { label: 'Cardiologia', value: MedicalSpecialty.Cardiology },
  { label: 'Ortopedia', value: MedicalSpecialty.Orthopedics },
  { label: 'Neurologia', value: MedicalSpecialty.Neurology },
  { label: 'Ginecologia', value: MedicalSpecialty.Gynecology },
  { label: 'Dermatologia', value: MedicalSpecialty.Dermatology },
  { label: 'Psiquiatria', value: MedicalSpecialty.Psychiatry },
  { label: 'Oftalmologia', value: MedicalSpecialty.Ophthalmology },
  { label: 'Otorrinolaringologia', value: MedicalSpecialty.Otorhinolaryngology },
  { label: 'Urologia', value: MedicalSpecialty.Urology },
];

const medicalSpecialtyLabels: Record<MedicalSpecialty, string> = {
  [MedicalSpecialty.GeneralPractice]: 'Clínica Geral',
  [MedicalSpecialty.Pediatrics]: 'Pediatria',
  [MedicalSpecialty.Cardiology]: 'Cardiologia',
  [MedicalSpecialty.Orthopedics]: 'Ortopedia',
  [MedicalSpecialty.Neurology]: 'Neurologia',
  [MedicalSpecialty.Gynecology]: 'Ginecologia',
  [MedicalSpecialty.Dermatology]: 'Dermatologia',
  [MedicalSpecialty.Psychiatry]: 'Psiquiatria',
  [MedicalSpecialty.Ophthalmology]: 'Oftalmologia',
  [MedicalSpecialty.Otorhinolaryngology]: 'Otorrinolaringologia',
  [MedicalSpecialty.Urology]: 'Urologia',
};

export function getMedicalSpecialtyLabel(specialty: MedicalSpecialty): string {
  return medicalSpecialtyLabels[specialty] ?? 'Desconhecida';
}

const attendanceStatusLabels: Record<AttendanceStatus, string> = {
  [AttendanceStatus.WaitingForTriage]: 'Aguardando triagem',
  [AttendanceStatus.WaitingForAttendance]: 'Aguardando atendimento',
  [AttendanceStatus.InAttendance]: 'Em atendimento',
  [AttendanceStatus.Completed]: 'Concluído',
  [AttendanceStatus.Cancelled]: 'Cancelado',
};

export function getAttendanceStatusLabel(status: AttendanceStatus): string {
  return attendanceStatusLabels[status] ?? 'Desconhecido';
}

const attendanceStatusSeverity: Record<
  AttendanceStatus,
  'success' | 'info' | 'warn' | 'danger' | 'secondary'
> = {
  [AttendanceStatus.WaitingForTriage]: 'warn',
  [AttendanceStatus.WaitingForAttendance]: 'info',
  [AttendanceStatus.InAttendance]: 'success',
  [AttendanceStatus.Completed]: 'secondary',
  [AttendanceStatus.Cancelled]: 'danger',
};

export function getAttendanceStatusSeverity(
  status: AttendanceStatus,
): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
  return attendanceStatusSeverity[status] ?? 'secondary';
}
