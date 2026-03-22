import { Component } from '@angular/core';

export type UserRole = 'admin' | 'editor' | 'viewer' | 'guest';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
}

export interface StatItem {
  label: string;
  value: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  readonly serverTime = new Date().toISOString();

  // *ngIf examples
  isLoggedIn = true;
  hasWarning = false;
  userProfile: { name: string; email: string } | null = {
    name: 'Иван Иванов',
    email: 'ivan@example.com',
  };
  emptyProfile: { name: string; email: string } | null = null;

  // *ngFor examples
  readonly stats: StatItem[] = [
    { label: 'Всего страниц', value: '5' },
    { label: 'ISR-страниц', value: '2' },
    { label: 'SSR без кеша', value: '2' },
    { label: 'Permanent кеш', value: '1' },
  ];

  readonly notifications: Notification[] = [
    { id: 1, message: 'Деплой завершён успешно', type: 'success' },
    { id: 2, message: 'Высокая нагрузка на сервер', type: 'warning' },
    { id: 3, message: 'Ошибка подключения к БД', type: 'error' },
    { id: 4, message: 'Доступна новая версия', type: 'info' },
    { id: 5, message: 'Кеш инвалидирован', type: 'success' },
  ];

  readonly emptyList: string[] = [];

  // [ngSwitch] / *ngSwitch examples
  currentRole: UserRole = 'admin';
  readonly roles: UserRole[] = ['admin', 'editor', 'viewer', 'guest'];

  trackById(_index: number, item: Notification): number {
    return item.id;
  }

  setRole(role: UserRole): void {
    this.currentRole = role;
  }

  toggleLogin(): void {
    this.isLoggedIn = !this.isLoggedIn;
  }

  toggleWarning(): void {
    this.hasWarning = !this.hasWarning;
  }
}
