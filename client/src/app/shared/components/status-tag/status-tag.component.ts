import { Component, computed, input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { AttendanceStatus } from '../../../models/enums/attendance-status';
import { getAttendanceStatusLabel, getAttendanceStatusSeverity } from '../../../utils/enum-options';

@Component({
  selector: 'app-status-tag',
  imports: [TagModule],
  template: '<p-tag [value]="label()" [severity]="severity()"></p-tag>',
})
export class StatusTagComponent {
  readonly status = input.required<AttendanceStatus>();

  readonly label = computed(() => getAttendanceStatusLabel(this.status()));
  readonly severity = computed(() => getAttendanceStatusSeverity(this.status()));
}
