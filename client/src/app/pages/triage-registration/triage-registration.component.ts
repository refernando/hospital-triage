import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { finalize } from 'rxjs';
import { AttendanceResponse } from '../../models/attendance';
import { TriageResponse } from '../../models/triage';
import { AttendancesService } from '../../services/attendances.service';
import { TriagesService } from '../../services/triages.service';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';
import { getMedicalSpecialtyLabel, medicalSpecialtyOptions } from '../../utils/enum-options';
import { MedicalSpecialty } from '../../models/enums/medical-specialty';

@Component({
  selector: 'app-triage-registration',
  imports: [
    ReactiveFormsModule,
    AppCardComponent,
    InputNumberModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    ButtonModule,
  ],
  templateUrl: './triage-registration.component.html',
})
export class TriageRegistrationComponent {
  private readonly fb = inject(FormBuilder);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly attendancesService = inject(AttendancesService);
  private readonly triagesService = inject(TriagesService);
  private readonly messageService = inject(MessageService);

  readonly specialtyOptions = medicalSpecialtyOptions;
  attendanceOptions: Array<{ label: string; value: number }> = [];
  waitingForTriageAttendances: AttendanceResponse[] = [];
  submitting = false;
  loadingWaitingAttendances = false;
  waitingAttendancesError: string | null = null;
  loadingLatestTriage = true;
  lastTriage?: TriageResponse;

  readonly getSpecialtyLabel = getMedicalSpecialtyLabel;

  readonly form = this.fb.nonNullable.group({
    attendanceId: [0, [Validators.required, Validators.min(1)]],
    symptoms: ['', [Validators.required, Validators.maxLength(500)]],
    bloodPressure: ['', [Validators.required, Validators.maxLength(30)]],
    weight: [0, [Validators.required, Validators.min(0.1)]],
    height: [0, [Validators.required, Validators.min(0.1), Validators.max(3)]],
    specialty: [MedicalSpecialty.GeneralPractice, [Validators.required]],
  });

  ngOnInit(): void {
    this.loadWaitingAttendances();
    this.loadLatestTriage();
  }

  loadWaitingAttendances(): void {
    this.loadingWaitingAttendances = true;
    this.waitingAttendancesError = null;

    this.attendancesService
      .listWaitingForTriage()
      .pipe(finalize(() => (this.loadingWaitingAttendances = false)))
      .subscribe({
        next: (items) => {
          this.waitingForTriageAttendances = items;
          this.attendanceOptions = items.map((attendance) => ({
            value: attendance.id,
            label: this.getAttendanceOptionLabel(attendance),
          }));
        },
        error: (error: HttpErrorResponse) => {
          this.waitingForTriageAttendances = [];
          this.attendanceOptions = [];
          this.waitingAttendancesError =
            (error.error as { message?: string } | null)?.message ||
            'Nao foi possivel carregar os atendimentos aguardando triagem.';
        },
      });
  }

  private loadLatestTriage(): void {
    this.loadingLatestTriage = true;
    this.cdr.markForCheck();

    this.triagesService.getLatest().subscribe({
      next: (triage) => {
        this.lastTriage = triage;
        this.loadingLatestTriage = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.lastTriage = undefined;
        this.loadingLatestTriage = false;
        this.cdr.markForCheck();
      },
    });
  }

  getAttendanceOptionLabel(attendance: AttendanceResponse): string {
    const patientName = attendance.patient?.name ?? 'Paciente sem identificação';
    return `#${attendance.sequentialNumber} - ${patientName}`;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    this.submitting = true;

    this.triagesService
      .register({
        attendanceId: payload.attendanceId,
        symptoms: payload.symptoms,
        bloodPressure: payload.bloodPressure,
        weight: payload.weight,
        height: payload.height,
        specialty: payload.specialty,
      })
      .pipe(finalize(() => (this.submitting = false)))
      .subscribe((triage) => {
        this.lastTriage = triage;
        this.cdr.markForCheck();
        this.messageService.add({
          severity: 'success',
          summary: 'Triagem registrada',
          detail: `Triagem do atendimento #${triage.attendanceId} salva com sucesso.`,
        });
        this.form.reset({
          attendanceId: 0,
          symptoms: '',
          bloodPressure: '',
          weight: 0,
          height: 0,
          specialty: MedicalSpecialty.GeneralPractice,
        });
        this.loadWaitingAttendances();
      });
  }
}
