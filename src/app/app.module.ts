import { NgModule, Optional, PLATFORM_ID, provideZoneChangeDetection } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import {
  PLATFORM_VARIANT,
  PRERENDER_VARIANT_TOKEN,
  PlatformVariant,
  detectBrowserPlatformVariant,
} from './platform-variant';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
  ],
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    {
      provide: PLATFORM_VARIANT,
      useFactory: (platformId: object, prerenderVariant: PlatformVariant | null) => {
        // On the server the factory reads PRERENDER_VARIANT_TOKEN from the platform injector
        // (provided via CommonEngine.render providers). On the browser it falls back to UA detection.
        if (isPlatformServer(platformId)) {
          return prerenderVariant ?? 'desktop';
        }
        return detectBrowserPlatformVariant();
      },
      deps: [PLATFORM_ID, [new Optional(), PRERENDER_VARIANT_TOKEN]],
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
