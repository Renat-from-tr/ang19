import { InjectionToken } from '@angular/core';

export type PlatformVariant = 'desktop' | 'mobile';

export const PLATFORM_VARIANT = new InjectionToken<PlatformVariant>('PLATFORM_VARIANT');

// Provided only at platform level (via CommonEngine.render providers).
// AppModule's PLATFORM_VARIANT factory injects this via @Optional() deps —
// module-level factories can resolve platform-level dependencies.
export const PRERENDER_VARIANT_TOKEN = new InjectionToken<PlatformVariant>('PRERENDER_VARIANT_TOKEN');

export function detectBrowserPlatformVariant(): PlatformVariant {
  if (typeof navigator !== 'undefined') {
    const ua = navigator.userAgent || '';
    if (/Mobile|Android|iP(hone|od|ad)|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
      return 'mobile';
    }
  }
  return 'desktop';
}
