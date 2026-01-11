import { Client } from '@/libs/firebase/client.service';
import { Component, Input } from '@angular/core';
import i18n from './i18n';
import { I18nService } from '@/shared/services/i18n.service';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { EmailFormComponent } from './email-form/email-form.component';
import { AppIcon } from '@/libs/icons';

@Component({
  imports: [EmailFormComponent, AppIcon],
  selector: 'defaults-provider',
  templateUrl: './defaults.component.html',
  styleUrls: ['./defaults.component.scss'],
})
export class DefaultsComponent {
  private _customer: Client | undefined;
  @Input()
  set customer(value: Client | undefined) {
    this._customer = value;
  }
  get customer(): Client | undefined {
    return this._customer;
  }
  private _hasError: boolean = false;
  @Input()
  set hasError(value: boolean) {
    this._hasError = value;
  }
  get hasError(): boolean {
    return this._hasError;
  }

  constructor(private localesService: I18nService) {}
  get provider() {
    return EMAIL_PROVIDERS.find((p) => p.code === this.customer?.emailProvider)!;
  }
  get ec() {
    return this.customer?.ec;
  }
  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
}
