import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { provideISR } from '@rx-angular/isr/server';

import { AppModule } from './app.module';
import { AppComponent } from './app.component';

@NgModule({
  imports: [AppModule, ServerModule],
  providers: [provideISR()],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
