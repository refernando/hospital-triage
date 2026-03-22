import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Menu } from 'primeng/menu';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-nav-bar',
  imports: [Menu, Menubar, Button, RouterLink],
  templateUrl: './nav-bar.component.html',
})
export class NavBarComponent {
  readonly items: MenuItem[] = [
    { label: 'Pacientes', icon: 'pi pi-user-plus', routerLink: '/patients' },
    { label: 'Consultar', icon: 'pi pi-users', routerLink: '/patients/manage' },
    { label: 'Fila', icon: 'pi pi-list-check', routerLink: '/queue' },
    { label: 'Triagem', icon: 'pi pi-heart', routerLink: '/triage' },
    { label: 'Painel', icon: 'pi pi-desktop', routerLink: '/panel/current' },
  ];
}
