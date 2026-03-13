import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteISRConfig } from '@rx-angular/isr/models';

import { ProductsComponent } from './products.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: ProductsComponent,
    data: { revalidate: 120 } satisfies RouteISRConfig,
  },
];

@NgModule({
  declarations: [ProductsComponent],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ProductsModule {}
