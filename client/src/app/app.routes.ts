import { Routes } from '@angular/router';
import { PatientRegistrationComponent } from './pages/patient-registration/patient-registration.component';
import { QueueDashboardComponent } from './pages/queue-dashboard/queue-dashboard.component';
import { TriageRegistrationComponent } from './pages/triage-registration/triage-registration.component';
import { PatientsManagementComponent } from './pages/patients-management/patients-management.component';
import { CurrentAttendancePanelComponent } from './pages/current-attendance-panel/current-attendance-panel.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'patients',
  },
  {
    path: 'patients',
    component: PatientRegistrationComponent,
  },
  {
    path: 'patients/manage',
    component: PatientsManagementComponent,
  },
  {
    path: 'queue',
    component: QueueDashboardComponent,
  },
  {
    path: 'triage',
    component: TriageRegistrationComponent,
  },
  {
    path: 'panel/current',
    component: CurrentAttendancePanelComponent,
  },
  {
    path: '**',
    redirectTo: 'patients',
  },
];
