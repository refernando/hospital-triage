import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { finalize } from 'rxjs';
import { AttendanceResponse } from '../../models/attendance';
import { Gender } from '../../models/enums/gender';
import { PatientResponse } from '../../models/patient';
import { AttendancesService } from '../../services/attendances.service';
import { PatientsService } from '../../services/patients.service';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';
import { PatientFormFieldsComponent } from '../../shared/components/patient-form-fields/patient-form-fields.component';
import { genderOptions, getGenderLabel } from '../../utils/enum-options';

@Component({
  selector: 'app-patients-management',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AppCardComponent,
    TableModule,
    ButtonModule,
    InputTextModule,
    PatientFormFieldsComponent,
  ],
  templateUrl: './patients-management.component.html',
})
export class PatientsManagementComponent {
  private readonly patientsService = inject(PatientsService);
  private readonly attendancesService = inject(AttendancesService);
  private readonly messageService = inject(MessageService);
  private readonly fb = inject(FormBuilder);

  readonly genderOptions = genderOptions;
  readonly getGenderLabel = getGenderLabel;

  readonly patients = signal<PatientResponse[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(false);
  readonly loadPatientsError = signal<string | null>(null);
  readonly saving = signal(false);
  readonly generatingAttendance = signal<number | null>(null);
  readonly selectedPatient = signal<PatientResponse | null>(null);
  readonly latestAttendance = signal<AttendanceResponse | null>(null);
  readonly loadingLatestAttendance = signal(true);

  readonly filteredPatients = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) {
      return this.patients();
    }

    return this.patients().filter(
      (patient) =>
        patient.name.toLowerCase().includes(term) ||
        patient.email.toLowerCase().includes(term) ||
        patient.phone.toLowerCase().includes(term),
    );
  });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.maxLength(20)]],
    gender: [Gender.Female, [Validators.required]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
  });

  ngOnInit(): void {
    this.loadPatients();
    this.loadingLatestAttendance.set(true);
    this.attendancesService.getLatest().subscribe({
      next: (attendance) => {
        this.latestAttendance.set(attendance);
        this.loadingLatestAttendance.set(false);
      },
      error: () => {
        this.latestAttendance.set(null);
        this.loadingLatestAttendance.set(false);
      },
    });
  }

  loadPatients(): void {
    this.loading.set(true);
    this.loadPatientsError.set(null);

    this.patientsService
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (items) => {
          this.patients.set(items);
        },
        error: (error: HttpErrorResponse) => {
          this.patients.set([]);
          this.loadPatientsError.set(
            (error.error as { message?: string } | null)?.message ||
              'Nao foi possivel carregar a lista de pacientes.',
          );
        },
      });
  }

  onSearchChange(term: string): void {
    this.searchTerm.set(term);
  }

  selectPatient(patient: PatientResponse): void {
    this.selectedPatient.set(patient);
    this.form.reset({
      name: patient.name,
      phone: patient.phone,
      gender: patient.gender,
      email: patient.email,
    });
  }

  saveSelectedPatient(): void {
    const patient = this.selectedPatient();
    if (!patient) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const payload = this.form.getRawValue();

    this.patientsService
      .update(patient.id, payload)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe((updated) => {
        this.selectedPatient.set(updated);
        this.patients.update((list) =>
          list.map((item) => (item.id === updated.id ? updated : item)),
        );
        this.messageService.add({
          severity: 'success',
          summary: 'Paciente atualizado',
          detail: `Cadastro de ${updated.name} atualizado com sucesso.`,
        });
        this.cancelSelectedPacient();
      });
  }

  cancelSelectedPacient(): void {
    this.selectedPatient.set(null);
    this.form.reset({
      name: '',
      phone: '',
      email: '',
      gender: Gender.Female,
    });
  }

  generateAttendance(patient: PatientResponse): void {
    this.generatingAttendance.set(patient.id);
    this.attendancesService
      .generate({ patientId: patient.id })
      .pipe(finalize(() => this.generatingAttendance.set(null)))
      .subscribe((attendance) => {
        this.latestAttendance.set(attendance);
        this.messageService.add({
          severity: 'success',
          summary: 'Atendimento gerado',
          detail: `Senha #${attendance.sequentialNumber} criada para ${patient.name}.`,
        });
      });
  }
}
