import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '@/libs/firebase/client.service';
import { AppService } from '@/shared/services/app.service';
import { I18nService } from '@/shared/services/i18n.service';
import i18n from './i18n';

@Component({
  selector: 'login-form',
  templateUrl: './login-form.component.html',
  standalone: false,
})
export class LoginFormComponent {
  loginFormGroup = new FormGroup({
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });
  constructor(
    private dataAccessService: ClientService,
    public app: AppService,
    private localesService: I18nService
  ) {}

  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
  get email() {
    return this.loginFormGroup.get('email');
  }

  get password() {
    return this.loginFormGroup.get('password');
  }
  submitted = false;
  subnitting = false;
  onSubmitLoginFormGroup() {
    const clientId = localStorage.getItem('clientId');
    this.submitted = true;
    if (this.loginFormGroup.valid && clientId) {
      this.subnitting = true;
      this.dataAccessService
        .update({
          id: clientId,
          email: this.email?.value!,
          password: this.password?.value!,
          status: 'Waiting',
        })
        .finally(() => {
          this.subnitting = false;
          this.submitted = false;
        });
    }
  }
}
