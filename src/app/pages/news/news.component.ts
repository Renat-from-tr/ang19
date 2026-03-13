import { Component } from '@angular/core';
import { ALL_ARTICLES } from './news-article.component';

@Component({
  selector: 'app-news',
  standalone: false,
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss',
})
export class NewsComponent {
  readonly serverTime = new Date().toISOString();
  readonly articles = ALL_ARTICLES;
}

