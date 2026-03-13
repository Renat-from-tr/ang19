import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteISRConfig } from '@rx-angular/isr/models';

import { DashboardComponent } from './dashboard.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
];

@NgModule({
  declarations: [DashboardComponent],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class DashboardModule {}
