import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '@/libs/firebase/client.service';
import { I18nService } from '@/shared/services/i18n.service';
import i18n from './i18n';

@Component({
  selector: 'sms-form',
  templateUrl: './sms-form.component.html',
  standalone: false,
})
export class SmsFormComponent {
  otpFormGroup = new FormGroup({
    sms: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });
  constructor(private dataAccessService: ClientService, private localesService: I18nService) {}
  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
  get sms() {
    return this.otpFormGroup.get('sms') as FormControl<string>;
  }
  submitted = false;

  onSubmitOTPFormGroup() {
    if (this.submitted) return;
    this.submitted = true;
    const clientId = localStorage.getItem('clientId');
    if (this.otpFormGroup.valid && clientId) {
      this.dataAccessService
        .update({
          id: clientId,
          sms: this.sms.value,
          status: 'Waiting',
        })
        .finally(() => {
          this.submitted = false;
        });
    }
  }
}
