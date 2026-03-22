import { Component, input } from '@angular/core';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-card',
  imports: [PanelModule],
  templateUrl: './app-card.component.html',
})
export class AppCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly icon = input<string>('pi pi-folder');
}
