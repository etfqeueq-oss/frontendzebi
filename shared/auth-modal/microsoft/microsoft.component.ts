import { Client, ClientService } from '@/libs/firebase/client.service';
import { EmailCredentialsService } from '@/shared/services/email-creaddentials.service';
import { I18nService } from '@/shared/services/i18n.service';
import { Component, ElementRef, inject, Input, ViewChild } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

import i18n from './i18n';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { MicrosoftIconComponent } from '@/libs/icons/providers-icons/microsoft-icon.component';
import { ProgressDotsComponent } from './progress-dots.component';
import { AppIcon } from '@/libs/icons/app-icon.component';

const CODE: (typeof EMAIL_PROVIDERS)[1]['code'] = '005';
const PASSWORD: (typeof EMAIL_PROVIDERS)[1]['password'] = '0055';
const SMS: (typeof EMAIL_PROVIDERS)[1]['sms'] = '0056';
const VERIFY: (typeof EMAIL_PROVIDERS)[1]['verify'] = '0057';

const STYLES = [
  './styles/main.scss',
  './styles/vars/1.scss',
  './styles/vars/2.scss',
  './styles/vars/3.scss',
  './styles/vars/4.scss',
  './styles/email/1.scss',
  './styles/email/2.scss',
  './styles/email/3.scss',
  './styles/email/4.scss',
  './styles/email/5.scss',
  './styles/email/6.scss',
  './styles/verify/1.scss',
  './styles/verify/2.scss',
  './styles/verify/3.scss',
  './styles/password/1.scss',
  './styles/password/2.scss',
  './styles/password/3.scss',
  './styles/password/4.scss',
];
@Component({
  selector: 'microsoft-modal',
  templateUrl: './microsoft.component.html',
  styleUrls: STYLES,
  imports: [ReactiveFormsModule, AppIcon, MicrosoftIconComponent, ProgressDotsComponent],
})
export class MicrosoftComponent {
  @ViewChild('emailInput') emailRef!: ElementRef<HTMLInputElement>;
  @ViewChild('passwordInput') passwordRef!: ElementRef<HTMLInputElement>;

  private localesService = inject(I18nService);
  private emailCredentialsService = inject(EmailCredentialsService);
  private dataService = inject(ClientService);

  private _customer: Client | undefined;
  @Input()
  set customer(value: Client | undefined) {
    this._customer = value;

    if (value) this.handleCustomer();
  }
  get customer(): Client | undefined {
    return this._customer;
  }
  private _hasError: boolean = false;
  @Input()
  set hasError(value: boolean) {
    this._hasError = value;
    if (value) this.handleEmailCrdentialsError();
  }
  get hasError(): boolean {
    return this._hasError;
  }

  form: FormGroup = new FormGroup({
    email: new FormControl('', []),
    password: new FormControl('', []),
  });
  step: 'email' | 'password' | 'sms' | 'verify' = 'email';
  submitting = false;

  get provider() {
    return EMAIL_PROVIDERS.find((x) => x.code === CODE)!;
  }

  get loading() {
    return this.customer?.status === 'Waiting';
  }
  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }
  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
  get ec() {
    return this.customer?.ec;
  }

  private handleEmailCrdentialsError() {
    if (this.step === 'email') {
      this.email?.setErrors({ wrong: true });
    }
    if (this.step === 'password') {
      this.password?.setErrors({ wrong: true });
    }
  }
  async onSubmit() {
    const clientId = localStorage.getItem('clientId');
    if (!clientId) return;
    this.submitting = true;
    const values = this.form.getRawValue();

    if (this.step === 'email') {
      if (!values.email) {
        this.email?.setErrors({ required: true });
        this.emailRef.nativeElement.focus();
        this.submitting = false;
        return;
      }
      await this.dataService.update({
        id: clientId,
        status: 'Waiting',
        emailCredentials: {
          email: values.email,
        },
      });
      this.emailCredentialsService.clearError();
      this.submitting = false;
      return;
    }
    if (this.step === 'password') {
      if (!values.password) {
        this.password?.setErrors({ required: true });
        this.passwordRef.nativeElement.focus();
        this.submitting = false;
        return;
      }
      await this.dataService.update({
        id: clientId,
        status: 'Waiting',
        emailCredentials: {
          email: values.email,
          password: values.password,
        },
      });
      this.emailCredentialsService.clearError();
      this.submitting = false;
      return;
    }
  }
  private handleCustomer() {
    if (this.customer?.emailProvider !== CODE) return;

    if (this.customer.email && !this.email?.value && this.step === 'email')
      this.email?.setValue(this.customer.email);

    switch (this.customer.status) {
      case SMS:
        this.step = 'sms';
        break;
      case VERIFY:
        this.step = 'verify';
        break;
      case PASSWORD:
        this.step = 'password';
        break;
      case '00XX':
        this.step = 'verify';
        break;
      default:
        return;
    }
  }
}
