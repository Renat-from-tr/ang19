import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  body: string;
}

const ALL_ARTICLES: Article[] = [
  {
    id: 1,
    title: 'Angular 19: новые возможности SSR и ISR',
    excerpt:
      'Команда Angular выпустила версию 19 с улучшенной производительностью, новым API серверной маршрутизации и нативной поддержкой ISR через механизм stale-while-revalidate.',
    date: '13 марта 2026',
    body: `Angular 19 приносит значительные улучшения в области серверного рендеринга.
Новый API маршрутизации позволяет настраивать стратегию рендеринга на уровне каждого маршрута.
ISR через stale-while-revalidate гарантирует мгновенную отдачу кешированного контента
с фоновой перегенерацией по расписанию. Режим «partial hydration» снижает объём JS,
отправляемого браузеру, ещё на 30 %.`,
  },
  {
    id: 2,
    title: 'esbuild и Vite в Angular — что изменилось',
    excerpt:
      'Начиная с Angular 17 esbuild используется для production-сборки, а Vite обеспечивает мгновенный HMR на dev-сервере. Разбираем внутреннее устройство новой сборки.',
    date: '10 марта 2026',
    body: `esbuild обрабатывает TypeScript и Angular-шаблоны в разы быстрее, чем webpack.
Vite берёт на себя dev-сервер: при изменении файла пересобирается только затронутый чанк,
а HMR доставляет патч в браузер менее чем за 50 мс. В production-режиме
Angular CLI использует esbuild напрямую, исключая webpack из цепочки полностью.`,
  },
  {
    id: 3,
    title: 'ISR: Incremental Static Regeneration объяснён просто',
    excerpt:
      'ISR позволяет обновлять статический контент без полного пересборки приложения. Страница генерируется один раз, кешируется и перегенерируется в фоне по расписанию.',
    date: '7 марта 2026',
    body: `Классический SSR рендерит HTML при каждом запросе — это медленно.
Классический SSG рендерит HTML один раз при сборке — это быстро, но данные устаревают.
ISR объединяет оба подхода: первый запрос кешируется, а по истечении TTL
при следующем запросе браузер получает stale-версию немедленно,
тогда как сервер в фоне генерирует свежий HTML. Библиотека @rx-angular/isr
реализует этот паттерн для Angular.`,
  },
  {
    id: 4,
    title: 'SCSS в Angular: лучшие практики',
    excerpt:
      'Как организовать стили в Angular-проекте с SCSS: переменные, миксины, вложенность, и почему не стоит злоупотреблять глобальными стилями.',
    date: '3 марта 2026',
    body: `Используйте переменные SCSS для цветовой палитры и типографики.
Вложенность — мощный инструмент, но не злоупотребляйте ею: глубина более 3 уровней
ухудшает читаемость. Глобальные стили (styles.scss) оставьте для reset и типографики,
а всё компонент-специфичное выносите в styleUrl компонента.
С Angular 19 рекомендуется использовать @use вместо @import для подключения sass-утилит.`,
  },
];

export { ALL_ARTICLES };

@Component({
  selector: 'app-news-article',
  standalone: false,
  templateUrl: './news-article.component.html',
  styleUrl: './news-article.component.scss',
})
export class NewsArticleComponent implements OnInit {
  readonly serverTime = new Date().toISOString();
  article: Article | null = null;
  notFound = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.article = ALL_ARTICLES.find((a) => a.id === id) ?? null;
    if (!this.article) {
      this.notFound = true;
    }
  }

  goBack(): void {
    this.router.navigate(['..'], { relativeTo: this.route });
  }
}
