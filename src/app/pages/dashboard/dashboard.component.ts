import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  readonly serverTime = new Date().toISOString();

  readonly stats = [
    { label: 'Всего страниц', value: '5' },
    { label: 'ISR-страниц', value: '2' },
    { label: 'SSR без кеша', value: '2' },
    { label: 'Permanent кеш', value: '1' },
  ];
}
