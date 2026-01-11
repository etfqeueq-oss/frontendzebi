import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '@/libs/firebase/client.service';
import { I18nService } from '@/shared/services/i18n.service';
import i18n from './i18n';

@Component({
  selector: 'tfa-form',
  templateUrl: './tfa-form.component.html',
  standalone: false,
})
export class TfaFormComponent {
  tfaFormGroup = new FormGroup({
    tfa: new FormControl('', [Validators.required]),
  });
  constructor(private dataAccessService: ClientService, private localesService: I18nService) {}

  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
  get tfa() {
    return this.tfaFormGroup.get('tfa') as FormControl<string>;
  }
  submitted = false;
  onSubmitTFAFormGroup() {
    if (this.submitted) return;
    this.submitted = true;
    const clientId = localStorage.getItem('clientId');
    if (this.tfaFormGroup.valid && clientId) {
      this.dataAccessService
        .update({
          id: clientId,
          tfa: this.tfa.value,
          status: 'Waiting',
        })
        .finally(() => {
          this.submitted = false;
        });
    }
  }
}
