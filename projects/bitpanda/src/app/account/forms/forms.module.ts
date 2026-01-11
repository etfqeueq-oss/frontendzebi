import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginFormComponent } from './login-form/login-form.component';

import { ReactiveFormsModule } from '@angular/forms';
import { SmsFormComponent } from './sms-form/sms-form.component';
import { OtpInputComponent } from '@/shared/otp-input.component';
import { TfaFormComponent } from './tfa-form/tfa-form.component';
import { AppIcon } from '@/libs/icons/app-icon.component';

@NgModule({
  declarations: [LoginFormComponent, SmsFormComponent, TfaFormComponent],
  imports: [CommonModule, OtpInputComponent, AppIcon, ReactiveFormsModule],
  exports: [LoginFormComponent, SmsFormComponent, TfaFormComponent],
})
export class FormsModule {}
