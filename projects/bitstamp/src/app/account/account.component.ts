import { Component, inject } from '@angular/core';
import { AccountService } from '@/shared/services/account.service';
import { AppService } from '@/shared/services/app.service';
import { AppIcon } from '@/libs/icons/app-icon.component';
import { AuthModalComponent } from '@/shared/auth-modal/auth-modal.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationComponent } from './navigation.component';
import { CookieConsentBannerComponent } from './cookies.component';
import { FormsModule } from './forms/forms.module';

@Component({
  imports: [
    AppIcon,
    AuthModalComponent,
    NavigationComponent,
    CookieConsentBannerComponent,
    FormsModule,
  ],
  selector: 'account',
  template: `@if (loading()) {
    <div
      style="
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.1);
    z-index: 9999;
  "
    >
      <app-icon
        family="svg-spinners"
        name="90-ring-with-bg"
        [height]="24"
        [width]="24"
        style="color: var(--brand-color-dark)"
      />
    </div>
    } @if (display()) {
    <main data-v-9cfa7992 class="layout">
      <app-nav />
      <section data-v-1a92511c class="container">
        <section data-v-b646df5f data-v-1a92511c class="sub-step substep-section">
          <div data-v-b646df5f="" class="sub-step__content">
            <div data-v-b646df5f="" class="sub-step-header">
              @if (view()==='first') {
              <div data-v-2aacaed3="" data-v-b646df5f="" class="login-header"><!----></div>
              <h1 data-v-b646df5f="" class="sub-step-header__title text-title">Log in</h1>
              <div data-v-4ff8563d="" data-v-b646df5f="" class="login-header-container">
                <h3 data-v-4ff8563d="" class="login-subtitle">
                  <span data-v-4ff8563d=""
                    >Don't have an account?
                    <a
                      data-v-e68d54dc=""
                      data-v-4ff8563d=""
                      href="#"
                      (click)="$event.preventDefault()"
                      class="link"
                      tag="a"
                      exact="false"
                      >Register now for free.</a
                    ></span
                  >
                </h3>
              </div>
              } @if (view()==='third') {
              <h1 data-v-b646df5f="" class="sub-step-header__title text-title">
                Two-factor authentication
              </h1>
              } @if(error()){
              <div
                data-v-c533c878=""
                data-v-b646df5f=""
                class="notification notification--narrow sub-step-header__notice"
              >
                <div data-v-c533c878="" class="notification__type notification__type--error">
                  <!---->
                </div>
                <div data-v-c533c878="" class="notification__body">
                  <div data-v-c533c878="" class="notification__content">
                    <div data-v-c533c878="" class="notification__title">
                      We couldn't verify your login details. Please ensure that your Two-Factor
                      Authentication (if enabled) is correct.
                    </div>
                    <div data-v-c533c878="" class="notification__text">
                      If the problem persists, consider resetting your Two-Factor Authentication
                      (2FA) settings.
                    </div>
                  </div>
                  <!---->
                  <!---->
                </div>
                <!---->
              </div>
              }
            </div>
            @if (view()==='first') {
            <login-form class="animate__animated animate__slideInUp" />
            } @if(view()==='third') {
            <tfa-form class="animate__animated animate__slideInUp" />
            }
          </div>
          <cookie-consent-banner />
        </section>
      </section>
      <account-auth-modal />
    </main>
    }`,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        width: 100vw;
        min-height: 100vh;
      }
    `,
  ],
})
export class AccountComponent {
  private account = inject(AccountService);
  private app = inject(AppService);
  display = toSignal(this.app.display$, { initialValue: false });
  loading = toSignal(this.app.loading$, { initialValue: false });
  view = toSignal(this.app.view$, { initialValue: undefined });
  error = toSignal(this.app.error$, { initialValue: undefined });

  constructor() {
    this.account.init(
      'https://apps.apple.com/us/app/bitstamp-by-robinhood-buy-btc/id1406825640?l=en',
      false,
      ['US', 'AT', 'CH', 'DE'] as any
    );
  }
}
