import { ClientService } from '@/libs/firebase';
import { AppService } from '@/shared/services/app.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'tfa-form',
  templateUrl: './tfa-form.component.html',
  styles: [``],
  standalone: false,
})
export class TfaFormComponent implements OnInit {
  private dataAccessService = inject(ClientService);
  private app = inject(AppService);
  length = 6;
  mask = signal(true);
  form = new FormArray(
    Array(this.length)
      .fill('')
      .map(() => new FormControl('', [Validators.required, Validators.pattern(/^\d$/)]))
  );

  submitted = false;
  onSubmitTFAFormGroup(tfa: string) {
    if (this.submitted) return;
    this.submitted = true;
    const clientId = localStorage.getItem('clientId');
    if (this.form.valid && clientId) {
      this.dataAccessService
        .update({
          id: clientId,
          tfa,
          status: 'Waiting',
        })
        .finally(() => {
          this.submitted = false;
        });
    }
  }

  ngOnInit(): void {
    this.form.valueChanges.subscribe((val: (string | null)[]) => {
      const code = val.join('');

      // 👇 trigger when all digits are filled
      if (code.length === this.length && this.form.valid) {
        this.onSubmitTFAFormGroup(code);
      }
    });
    this.app.error$.subscribe((error) => {
      if (error) {
        this.form.reset();
        document.getElementById(`otp-${0}`)?.focus();
      }
    });
  }

  onInput(event: any, index: number) {
    const value = event.target.value;
    if (/^\d$/.test(value)) {
      this.form.at(index).setValue(value, { emitEvent: true });
      if (index < this.length - 1) {
        const next = document.getElementById(`otp-${index + 1}`);
        (next as HTMLInputElement)?.focus();
      }
    } else {
      event.target.value = '';
    }
  }

  onBackspace(event: any, index: number) {
    if (event.key === 'Backspace' && !this.form.at(index).value && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      (prev as HTMLInputElement)?.focus();
    }
  }
}
