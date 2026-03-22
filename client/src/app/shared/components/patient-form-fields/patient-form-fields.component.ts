import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SelectItem } from 'primeng/api';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Checkbox } from 'primeng/checkbox';

@Component({
  selector: 'app-patient-form-fields',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputMaskModule,
    SelectModule,
    Checkbox,
  ],
  templateUrl: './patient-form-fields.component.html',
})
export class PatientFormFieldsComponent {
  form = input.required<FormGroup>();
  genderOptions = input<SelectItem[]>([]);
  showGenerateAttendance = input(false);
  compact = input(false);
  formSubmit = output<void>();

  onSubmit(): void {
    this.formSubmit.emit();
  }
}
