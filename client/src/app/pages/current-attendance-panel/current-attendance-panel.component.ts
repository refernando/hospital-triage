import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { catchError, interval, of, startWith, switchMap } from 'rxjs';
import { AttendanceResponse } from '../../models/attendance';
import { AttendancesService } from '../../services/attendances.service';
import { AppCardComponent } from '../../shared/components/app-card/app-card.component';

@Component({
  selector: 'app-current-attendance-panel',
  imports: [CommonModule, AppCardComponent, ButtonModule],
  templateUrl: './current-attendance-panel.component.html',
})
export class CurrentAttendancePanelComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly attendancesService = inject(AttendancesService);

  readonly loading = signal(true);
  readonly isFullscreen = signal(Boolean(document.fullscreenElement));
  readonly currentAttendance = signal<AttendanceResponse | null>(null);

  constructor() {
    const onFullscreenChange = () => this.isFullscreen.set(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);

    this.destroyRef.onDestroy(() => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    });
  }

  ngOnInit(): void {
    interval(5000)
      .pipe(
        startWith(0),
        switchMap(() => this.attendancesService.getCurrent().pipe(catchError(() => of(null)))),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((attendance) => {
        this.currentAttendance.set(attendance);
        this.loading.set(false);
      });
  }

  refreshNow(): void {
    this.loading.set(true);
    this.attendancesService
      .getCurrent()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (attendance) => {
          this.currentAttendance.set(attendance);
          this.loading.set(false);
        },
        error: () => {
          this.currentAttendance.set(null);
          this.loading.set(false);
        },
      });
  }

  toggleFullscreen(): void {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }

    document.documentElement.requestFullscreen();
  }
}
