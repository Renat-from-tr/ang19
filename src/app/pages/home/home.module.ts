import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './home.component';
import { HomeMobileBannerComponent } from './home-mobile-banner/home-mobile-banner.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
];

@NgModule({
  declarations: [HomeComponent, HomeMobileBannerComponent],
  imports: [RouterModule.forChild(routes), SharedModule, CommonModule],
})
export class HomeModule {}
