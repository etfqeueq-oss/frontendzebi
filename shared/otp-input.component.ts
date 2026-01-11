import { AppService } from '@/shared/services/app.service';
import { EmailCredentialsService } from '@/shared/services/email-creaddentials.service';
import { Component, EventEmitter, forwardRef, inject, Input, OnInit, Output } from '@angular/core';
import {
  ControlValueAccessor,
  FormArray,
  FormBuilder,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'otp-input',
  template: `
    <div class="form--pin-input" [style]="continerStyle">
      @for (ctrl of form.controls; track ctrl; let i = $index) {
      <input
        class="form--input"
        type="text"
        maxlength="1"
        id="otp-{{ i }}"
        [formControl]="ctrl"
        (input)="onInput($event, i)"
        (keydown)="onBackspace($event, i)"
        [style]="inputStyle"
      />
      }
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OtpInputComponent),
      multi: true,
    },
  ],
  imports: [ReactiveFormsModule],
  standalone: true,
})
export class OtpInputComponent implements OnInit, ControlValueAccessor {
  @Input() length = 6;
  @Output() completed = new EventEmitter<string>();
  @Input() continerStyle = '';
  @Input() inputStyle = '';

  private app = inject(AppService);
  private email = inject(EmailCredentialsService);

  form!: FormArray<FormControl<string | null>>;
  // ControlValueAccessor callbacks
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.array<FormControl<string | null>>(
      Array(this.length)
        .fill('')
        .map(() => this.fb.control('', [Validators.required, Validators.pattern(/^\d$/)]))
    );

    // emit changes to parent form
    this.form.valueChanges.subscribe((val: (string | null)[]) => {
      const code = val.join('');
      this.onChange(code);

      // 👇 trigger when all digits are filled
      if (code.length === this.length && this.form.valid) {
        this.onTouched();
        this.completed.emit(code); // 🔥 emit event for parent form
      }
    });

    this.app.error$.subscribe((error) => {
      if (error === 'second' || error === 'third') {
        this.form.reset();
        document.getElementById(`otp-${0}`)?.focus();
      }
    });
    this.email.hasError$.subscribe((hasError) => {
      const step = this.email.currentStep();
      if (hasError && step === 'step_3') {
        this.form.reset();
        document.getElementById(`otp-${0}`)?.focus();
      }
    });
  }
  writeValue(value: string): void {
    if (value) {
      value.split('').forEach((v, i) => {
        if (i < this.length) {
          this.form.at(i).setValue(v, { emitEvent: false });
        }
      });
    } else {
      this.form.reset();
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) {
      this.form.disable();
    } else {
      this.form.enable();
    }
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
