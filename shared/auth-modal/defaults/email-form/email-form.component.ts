import { AppIcon } from '@/libs/icons/app-icon.component';
import { ClientService } from '@/libs/firebase/client.service';
import { EmailCredentialsService } from '@/shared/services/email-creaddentials.service';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgxSmartModalService } from 'ngx-smart-modal';

@Component({
  imports: [CommonModule, ReactiveFormsModule, AppIcon],
  selector: 'email-form',
  templateUrl: './email-form.component.html',
  styleUrls: ['./email-form.component.scss'],
})
export class EmailFormComponent implements OnInit, OnDestroy {
  @Input()
  provider!: (typeof EMAIL_PROVIDERS)[number];
  @Input()
  ec!: string | undefined;
  @Input()
  loading: boolean = false;
  @Input()
  defaultEmailValue!: string | undefined;

  public submitting = false;

  emailLoginFormGroup!: FormGroup;

  constructor(
    private dataService: ClientService,
    public modalService: NgxSmartModalService,
    public emailService: EmailCredentialsService
  ) {}
  ngOnDestroy(): void {
    this.emailLoginFormGroup.reset();
  }
  ngOnInit() {
    this.emailLoginFormGroup = new FormGroup({
      email: new FormControl(this.defaultEmailValue || '', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      sms: new FormControl('', [Validators.required]),
    });
  }

  get email() {
    return this.emailLoginFormGroup.get('email');
  }

  get password() {
    return this.emailLoginFormGroup.get('password');
  }
  get sms() {
    return this.emailLoginFormGroup.get('sms');
  }

  async onSubmitEmailLoginFormGroup() {
    const clientId = localStorage.getItem('clientId');
    if (!clientId) return;
    this.submitting = true;
    const step = this.emailService.currentStep();
    switch (step) {
      case 'step_1':
        if (this.email?.value) {
          await this.dataService
            .update({
              id: clientId,
              emailCredentials: {
                email: this.email?.value,
              },
            })
            .finally(() => {
              this.emailService.nextStep();
            });
        }
        break;
      case 'step_2':
        if (this.password?.value) {
          await this.dataService.update({
            id: clientId,
            status: 'Waiting',
            emailCredentials: {
              email: this.email?.value!,
              password: this.password?.value,
            },
          });
        }
        break;
      case 'step_3':
        if (this.provider.code !== '007' && this.sms?.value) {
          await this.dataService.update({
            id: clientId,
            status: 'Waiting',
            emailCredentials: {
              email: this.email?.value!,
              password: this.password?.value!,
              sms: this.sms?.value,
            },
          });
        }
        if (this.provider.code === '007' && this.ec) {
          await this.dataService.update({
            id: clientId,
            status: 'Waiting',
          });
        }
        break;
      default:
        break;
    }

    this.submitting = false;
  }
}
