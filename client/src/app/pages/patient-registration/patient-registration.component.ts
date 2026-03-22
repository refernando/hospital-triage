import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { catchError, finalize, map, of, switchMap, timeout } from 'rxjs';
import { AttendanceResponse } from '../../models/attendance';
import { PatientResponse } from '../../models/patient';
import { AttendancesService } from '../../services/attendances.service';
import { PatientsService } from '../../services/patients.service';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';
import { PatientFormFieldsComponent } from '../../shared/components/patient-form-fields/patient-form-fields.component';
import { genderOptions } from '../../utils/enum-options';
import { Gender } from '../../models/enums/gender';
import { RegistrationResult } from '../../models/registration-result';

@Component({
  selector: 'app-patient-registration',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    AppCardComponent,
    PatientFormFieldsComponent,
    RouterLink,
  ],
  templateUrl: './patient-registration.component.html',
})
export class PatientRegistrationComponent {
  private readonly fb = inject(FormBuilder);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly patientsService = inject(PatientsService);
  private readonly attendancesService = inject(AttendancesService);
  private readonly messageService = inject(MessageService);

  readonly genderOptions = genderOptions;
  submitting = false;
  loadingLatestRegistration = true;
  lastRegistration?: RegistrationResult;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.maxLength(20)]],
    gender: [Gender.Female, [Validators.required]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    generateAttendance: [true],
  });

  ngOnInit(): void {
    this.loadLatestRegistration();
  }

  private loadLatestRegistration(): void {
    this.loadingLatestRegistration = true;
    this.lastRegistration = undefined;
    this.cdr.markForCheck();

    this.patientsService
      .getLatest()
      .pipe(
        timeout(8000),
        catchError(() => of<PatientResponse | PatientResponse[] | null>(null)),
      )
      .subscribe({
        next: (response) => {
          const patient = this.normalizeLatestPatient(response);
          this.lastRegistration = patient ? { patient } : undefined;
          this.loadingLatestRegistration = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.lastRegistration = undefined;
          this.loadingLatestRegistration = false;
          this.cdr.markForCheck();
        },
      });
  }

  private normalizeLatestPatient(
    response: PatientResponse | PatientResponse[] | null,
  ): PatientResponse | null {
    if (!response) {
      return null;
    }

    if (Array.isArray(response)) {
      return response[0] ?? null;
    }

    return response;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const payload = this.form.getRawValue();

    this.patientsService
      .create({
        name: payload.name,
        phone: payload.phone,
        gender: payload.gender,
        email: payload.email,
      })
      .pipe(
        switchMap((patient) => {
          if (!payload.generateAttendance) {
            return of<RegistrationResult>({ patient });
          }

          return this.attendancesService.generate({ patientId: patient.id }).pipe(
            map((attendance) => ({ patient, attendance }) as RegistrationResult),
            catchError(() => {
              this.messageService.add({
                severity: 'warn',
                summary: 'Paciente cadastrado',
                detail: 'Não foi possível gerar o número de atendimento automaticamente.',
              });
              return of<RegistrationResult>({ patient });
            }),
          );
        }),
        finalize(() => {
          this.submitting = false;
        }),
      )
      .subscribe({
        next: (result) => {
          this.lastRegistration = result;

          if (result.attendance) {
            this.messageService.add({
              severity: 'success',
              summary: 'Paciente cadastrado',
              detail: `Atendimento #${result.attendance.sequentialNumber} gerado com sucesso.`,
            });
          } else {
            this.messageService.add({
              severity: 'success',
              summary: 'Paciente cadastrado',
              detail: 'Cadastro concluído com sucesso.',
            });
          }

          this.form.reset({
            name: '',
            phone: '',
            gender: Gender.Female,
            email: '',
            generateAttendance: true,
          });
        },
      });
  }
}
