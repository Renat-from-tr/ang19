import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteISRConfig } from '@rx-angular/isr/models';

import { AboutComponent } from './about.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: AboutComponent,
    data: { revalidate: 0 } satisfies RouteISRConfig,
  },
];

@NgModule({
  declarations: [AboutComponent],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class AboutModule {}
