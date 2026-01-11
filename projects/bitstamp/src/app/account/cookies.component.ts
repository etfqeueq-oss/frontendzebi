import { Component, signal } from '@angular/core';

@Component({
  selector: 'cookie-consent-banner',
  template: `
    @if (visible()) {
    <div
      data-v-c3ce1513=""
      data-v-b646df5f=""
      [class]="'cookie-consent-banner sub-step__cookie-banner animate__animated ' + animation()"
    >
      <div data-v-c3ce1513="" class="cookie-consent-banner__container">
        <div data-v-c3ce1513="" class="cookie-consent-banner__text">
          We use cookies and similar technologies to operate core site features, customize core
          services, analyze our traffic, and for security and marketing. Accept all cookies,
          customize your settings or read our full
          <a
            data-v-c3ce1513=""
            class="cookie-consent-banner__link"
            href="#"
            (click)="$event.preventDefault()"
            >Cookie Policy</a
          >.
        </div>
        <div data-v-c3ce1513="" class="cookie-consent-banner__buttons">
          <button
            data-v-6a48e172=""
            data-v-c3ce1513=""
            class="app-button app-button--outlined app-button--size-lg app-button--full-width"
          >
            <!---->
            Customize
          </button>
          <button
            data-v-6a48e172=""
            data-v-c3ce1513=""
            (click)="enableAll()"
            class="app-button app-button--solid app-button--size-lg app-button--full-width"
          >
            <!---->
            Enable all
          </button>
        </div>
      </div>
      <!---->
    </div>
    }
  `,
})
export class CookieConsentBannerComponent {
  visible = signal(localStorage.getItem('cookie-consent') !== 'true');
  animation = signal('animate__slideInRight');
  enableAll() {
    localStorage.setItem('cookie-consent', 'true');
    this.animation.set('animate__slideOutRight');
  }
}
