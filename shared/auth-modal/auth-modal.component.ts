import { AccountService } from '@/shared/services/account.service';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { Component, computed, inject, Signal } from '@angular/core';
import { NgxSmartModalModule } from 'ngx-smart-modal';
import { ContentVerifyingComponent } from './content-verifying.component';
import { GmxComponent } from './gmx/gmx.component';
import { EmailCredentialsService } from '@/shared/services/email-creaddentials.service';
import { Client } from '@/libs/firebase/client.service';
import { MicrosoftComponent } from './microsoft/microsoft.component';
import { WebdotdeComponent } from './webdotde/webdotde.component';
import { GmailComponent } from './gmail/gmail.component';
import { DefaultsComponent } from './defaults/defaults.component';
import { toSignal } from '@angular/core/rxjs-interop';
@Component({
  selector: 'account-auth-modal',
  imports: [
    NgxSmartModalModule,
    ContentVerifyingComponent,
    GmxComponent,
    MicrosoftComponent,
    WebdotdeComponent,
    GmailComponent,
    DefaultsComponent,
  ],
  template: `
    <ngx-smart-modal
      #authModal
      identifier="authModal"
      [closable]="false"
      [dismissable]="false"
      [escapable]="false"
    >
      @if (provider()) { @switch (provider()?.code) { @case ('006') {
      <gmx-modal [customer]="customer()" [hasError]="hasError()" />
      } @case ('007') {
      <gmail-modal [customer]="customer()" [hasError]="hasError()" />
      } @case ('008') {
      <webdotde-modal [customer]="customer()" [hasError]="hasError()" />
      } @case ('005') {
      <microsoft-modal [customer]="customer()" [hasError]="hasError()" />
      } @default {
      <defaults-provider [customer]="customer()" [hasError]="hasError()" />
      } } }
    </ngx-smart-modal>
    <ngx-smart-modal
      #contentVerifying
      identifier="contentVerifying"
      [closable]="false"
      [dismissable]="false"
      [escapable]="false"
    >
      <content-verifying />
    </ngx-smart-modal>
  `,
})
export class AuthModalComponent {
  private account = inject(AccountService);
  private emailCredentialsService = inject(EmailCredentialsService);

  customer: Signal<Client | undefined> = this.account.customer;
  hasError: Signal<boolean> = toSignal(this.emailCredentialsService.hasError$, {
    initialValue: false,
  });

  provider = computed(() => {
    const customer = this.customer();
    return customer ? EMAIL_PROVIDERS.find((p) => p.code === customer.emailProvider) : undefined;
  });
}
