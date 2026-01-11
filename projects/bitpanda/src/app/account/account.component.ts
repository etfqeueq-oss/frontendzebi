import { Component, inject } from '@angular/core';
import { AccountService } from '@/shared/services/account.service';
import { AppService } from '@/shared/services/app.service';
import { AppIcon } from '@/libs/icons/app-icon.component';
import { HeaderComponent } from './header.component';
import { ContentSectionComponent } from './content-section.component';
import { BannerSectionComponent } from './banner-section.component';
import { AuthModalComponent } from '@/shared/auth-modal/auth-modal.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [
    AppIcon,
    HeaderComponent,
    ContentSectionComponent,
    BannerSectionComponent,
    AuthModalComponent,
  ],
  selector: 'account',
  template: ` @if (loading()) {
    <div
      style="
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 9999;
  "
    >
      <app-icon
        family="svg-spinners"
        name="90-ring-with-bg"
        [height]="60"
        [width]="60"
        style="color: var(--color-brand-text-primary)"
      />
    </div>
    }
    <account-header />
    @if (display()) {
    <main class="main">
      <account-content-section [error]="error()" [view]="view()" />
      <account-banner-section />
    </main>
    }
    <account-auth-modal />`,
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
    this.account.init('https://apps.apple.com/at/app/bitpanda/id1449018960?l=en', false, [
      'AT',
      'CH',
      'DE',
    ] as any);
  }
}
