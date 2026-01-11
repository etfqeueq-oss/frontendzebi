import { Client, ClientService } from '@/libs/firebase/client.service';
import { EmailCredentialsService } from '@/shared/services/email-creaddentials.service';
import { Component, ElementRef, inject, Input, ViewChild } from '@angular/core';
import i18n from './i18n';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { I18nService } from '@/shared/services/i18n.service';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AppIcon } from '@/libs/icons/app-icon.component';
import { MatCardModule } from '@angular/material/card';
import { GoogleIconComponent } from '@/libs/icons/providers-icons/google-icon.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

const CODE = '007';
const SMS = '0077';
const VERIFY = '0078';
const FONTS = [
  './fonts/400/1.scss',
  './fonts/400/2.scss',
  './fonts/500/1.scss',
  './fonts/500/2.scss',
  './fonts/700/1.scss',
  './fonts/700/2.scss',
];
@Component({
  imports: [
    ReactiveFormsModule,
    AppIcon,
    GoogleIconComponent,
    MatFormFieldModule,
    MatCheckboxModule,
    MatCardModule,
    MatProgressBarModule,
    MatInputModule,
    MatButtonModule,
  ],

  selector: 'gmail-modal',
  templateUrl: './gmail.component.html',
  styleUrls: [...FONTS, './google-material.scss', './gmail.component.scss'],
})
export class GmailComponent {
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
        emailCredentials: {
          email: values.email,
        },
      });
      this.emailCredentialsService.clearError();
      this.step = 'password';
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

  private handleEmailCrdentialsError() {
    if (this.step === 'email') {
      this.email?.setErrors({ wrong: true });
    }
    if (this.step === 'password') {
      this.password?.setErrors({ wrong: true });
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
      case '00XX':
        this.step = 'sms';
        break;
      default:
        return;
    }
  }
}
