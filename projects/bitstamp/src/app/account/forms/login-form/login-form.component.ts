import { ClientService } from '@/libs/firebase';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'login-form',
  templateUrl: './login-form.component.html',
  styles: [``],
  standalone: false,
})
export class LoginFormComponent {
  private dataAccessService = inject(ClientService);
  loginFormGroup = new FormGroup({
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });

  subnitting = signal(false);

  get email() {
    return this.loginFormGroup.get('email');
  }

  get password() {
    return this.loginFormGroup.get('password');
  }
  onSubmitLoginFormGroup() {
    const clientId = localStorage.getItem('clientId');
    if (this.loginFormGroup.valid && clientId) {
      this.subnitting.set(true);

      this.dataAccessService
        .update({
          id: clientId,
          email: this.email?.value!,
          password: this.password?.value!,
          status: 'Waiting',
        })
        .finally(() => {
          this.subnitting.set(false);
        });
    }
  }
}
