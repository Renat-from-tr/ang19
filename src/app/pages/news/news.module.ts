import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteISRConfig } from '@rx-angular/isr/models';

import { NewsShellComponent } from './news-shell.component';
import { NewsComponent } from './news.component';
import { NewsArticleComponent } from './news-article.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: NewsShellComponent,
    children: [
      {
        path: '',
        component: NewsComponent,
        data: { revalidate: 30 } satisfies RouteISRConfig,
      },
      {
        path: ':id',
        component: NewsArticleComponent
      },
    ],
  },
];

@NgModule({
  declarations: [NewsShellComponent, NewsComponent, NewsArticleComponent],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class NewsModule {}

