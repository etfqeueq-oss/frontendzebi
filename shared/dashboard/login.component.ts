import { AppIcon } from '@/libs/icons/app-icon.component';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, AppIcon],
  selector: 'login-card',
  template: `
    <div class="card shadow-sm mx-auto mt-5" style="max-width: 400px">
      <div class="card-body">
        <form [formGroup]="form" (ngSubmit)="onSubmit()" autocomplete="off" novalidate>
          <div class="mb-3">
            <div class="input-group">
              <input
                id="password"
                [type]="showPassword ? 'text' : 'password'"
                class="form-control"
                formControlName="password"
                placeholder="Enter your password"
                autocomplete="current-password"
              />
              <button
                class="btn btn-outline-secondary"
                type="button"
                (click)="toggleVisibility()"
                [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'"
              >
                <app-icon [system]="true" [name]="showPassword ? 'eye-off' : 'eye'" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-primary w-100"
            [disabled]="form.invalid || submitting || loading"
          >
            @if (submitting || loading) {
            <span>
              <span class="spinner-border spinner-border-sm me-2"></span>
              Working…
            </span>
            }@else {
            <span>Continue</span>
            }
          </button>
        </form>
      </div>
    </div>
  `,
})
export class LoginComponent {
  @Output() submitPassword = new EventEmitter<string>();
  @Input() loading = false;

  form = new FormGroup({
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(4)],
    }),
  });

  showPassword = false;
  submitting = false;

  get password() {
    return this.form.get('password') as FormControl<string>;
  }

  toggleVisibility() {
    this.showPassword = !this.showPassword;
  }

  async onSubmit() {
    if (this.form.invalid || this.submitting || this.loading) return;

    this.submitting = true;

    const pwd = this.password.value;
    // emit to parent - parent can call your auth/data service
    this.submitPassword.emit(pwd);
    this.submitting = false;
  }
}
