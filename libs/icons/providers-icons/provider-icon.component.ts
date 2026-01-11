import { EMAIL_PROVIDERS } from '@/utils/constants';
import { Component, Input } from '@angular/core';
import { GoogleIconComponent } from './google-icon.component';
import { MicrosoftIconComponent } from './microsoft-icon.component';

@Component({
  imports: [GoogleIconComponent, MicrosoftIconComponent],
  selector: 'provider-icon',
  template: `@switch (provider) { @case ('microsoft') {
    <microsoft-icon />
    } @case ('gmail') {
    <google-icon />
    } @default { } }`,
})
export class ProviderIconComponent {
  @Input() provider!: (typeof EMAIL_PROVIDERS)[number]['icon'];
}
