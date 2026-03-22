import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { catchError, finalize, forkJoin, of } from 'rxjs';
import { AttendanceResponse } from '../../models/attendance';
import { TriageResponse } from '../../models/triage';
import { AttendanceStatus } from '../../models/enums/attendance-status';
import { AttendancesService } from '../../services/attendances.service';
import { TriagesService } from '../../services/triages.service';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';
import { StatusTagComponent } from '../../shared/components/status-tag/status-tag.component';
import { getMedicalSpecialtyLabel } from '../../utils/enum-options';

@Component({
  selector: 'app-queue-dashboard',
  imports: [CommonModule, AppCardComponent, ButtonModule, TableModule, StatusTagComponent],
  templateUrl: './queue-dashboard.component.html',
})
export class QueueDashboardComponent {
  private readonly attendancesService = inject(AttendancesService);
  private readonly triagesService = inject(TriagesService);
  private readonly messageService = inject(MessageService);

  readonly waitingQueue = signal<AttendanceResponse[]>([]);
  readonly allAttendances = signal<AttendanceResponse[]>([]);
  readonly loading = signal(false);
  readonly callingNext = signal(false);
  readonly completing = signal<number | null>(null);
  readonly canceling = signal<number | null>(null);
  readonly currentAttendance = signal<AttendanceResponse | null>(null);
  readonly currentTriage = signal<TriageResponse | null>(null);
  readonly loadingCurrentTriage = signal(false);
  readonly attendanceStatus = AttendanceStatus;
  readonly getSpecialtyLabel = getMedicalSpecialtyLabel;

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    forkJoin({
      waiting: this.attendancesService.listWaitingQueue(),
      all: this.attendancesService.listAll(),
      current: this.attendancesService.getCurrent().pipe(catchError(() => of(null))),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ waiting, all, current }) => {
          this.waitingQueue.set(waiting);
          this.allAttendances.set(all);
          this.currentAttendance.set(current);
          this.loadCurrentTriage(current?.id ?? null);
        },
        error: () => {
          this.waitingQueue.set([]);
          this.allAttendances.set([]);
          this.currentAttendance.set(null);
          this.currentTriage.set(null);
        },
      });
  }

  private loadCurrentTriage(attendanceId: number | null): void {
    if (!attendanceId) {
      this.currentTriage.set(null);
      this.loadingCurrentTriage.set(false);
      return;
    }

    this.loadingCurrentTriage.set(true);

    this.triagesService
      .getByAttendanceId(attendanceId)
      .pipe(finalize(() => this.loadingCurrentTriage.set(false)))
      .subscribe({
        next: (triage) => this.currentTriage.set(triage),
        error: () => this.currentTriage.set(null),
      });
  }

  callNextFromQueue(): void {
    this.callingNext.set(true);

    this.attendancesService
      .callNextFromQueue()
      .pipe(finalize(() => this.callingNext.set(false)))
      .subscribe((attendance) => {
        this.currentAttendance.set(attendance);
        this.loadCurrentTriage(attendance.id);
        this.messageService.add({
          severity: 'success',
          summary: 'Paciente chamado',
          detail: `Senha #${attendance.sequentialNumber} chamada para atendimento.`,
        });
        this.loadData();
      });
  }

  completeAttendance(attendance: AttendanceResponse): void {
    this.completing.set(attendance.id);

    this.attendancesService
      .complete(attendance.id)
      .pipe(finalize(() => this.completing.set(null)))
      .subscribe(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Atendimento finalizado',
          detail: `Senha #${attendance.sequentialNumber} finalizada com sucesso.`,
        });
        this.loadData();
      });
  }

  cancelAttendance(attendance: AttendanceResponse): void {
    this.canceling.set(attendance.id);

    this.attendancesService
      .cancel(attendance.id)
      .pipe(finalize(() => this.canceling.set(null)))
      .subscribe(() => {
        this.messageService.add({
          severity: 'warn',
          summary: 'Atendimento cancelado',
          detail: `Senha #${attendance.sequentialNumber} cancelada com sucesso.`,
        });
        this.loadData();
      });
  }
}
