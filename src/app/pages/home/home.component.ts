import { Component, Inject } from '@angular/core';
import { PLATFORM_VARIANT, PlatformVariant } from '../../platform-variant';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly serverTime = new Date().toISOString();
  readonly isMobile: boolean;

  constructor(@Inject(PLATFORM_VARIANT) variant: PlatformVariant) {
    this.isMobile = variant === 'mobile';
  }
}
