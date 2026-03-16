import { Component, Input } from '@angular/core';

export type CacheMode = 'ssr' | 'isr' | 'permanent' | 'prerender';

@Component({
  selector: 'app-cache-info',
  standalone: false,
  templateUrl: './cache-info.component.html',
  styleUrl: './cache-info.component.scss',
})
export class CacheInfoComponent {
  @Input({ required: true }) mode!: CacheMode;
  @Input({ required: true }) serverTime!: string;
  /** revalidate, переданный в data маршрута (только для режима isr) */
  @Input() revalidate?: number;

  get label(): string {
    switch (this.mode) {
      case 'ssr':       return '🔄 SSR — без кеша';
      case 'isr':       return '♻️ ISR — stale-while-revalidate';
      case 'permanent': return '🔒 Permanent cache — только ручная инвалидация';
      case 'prerender': return '📄 Prerender — статическая генерация';
    }
  }

  get description(): string {
    switch (this.mode) {
      case 'ssr':
        return 'Страница рендерится на сервере при каждом запросе (revalidate: null). Кеш не используется.';
      case 'isr':
        return `Кеш актуален ${this.revalidate} с. После истечения при следующем запросе кеш отдаётся немедленно (STALE), а перегенерация выполняется в фоне (backgroundRevalidation: true).`;
      case 'permanent':
        return 'Страница кешируется навсегда (revalidate: 0). Обновить можно только через POST /api/invalidate-isr.';
      case 'prerender':
        return 'Страница сгенерирована статически во время сборки и обслуживается как статический файл.';
    }
  }

  get badgeClass(): string {
    return `badge badge--${this.mode}`;
  }
}
