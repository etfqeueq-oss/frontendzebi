import { I18nService } from '@/shared/services/i18n.service';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { AppIcon } from '@/libs/icons/app-icon.component';

const i18n = {
  EN: ['I am human'],
  DE: ['Ich bin ein Mensch'],
  CS: ['Jsem člověk'],
  FR: ['Je suis un humain'],
  HR: ['Ja sam čovjek'],
  HU: ['Ember vagyok'],
  IT: ['Sono un essere umano'],
  PL: ['Jestem człowiekiem'],
  RO: ['Sunt om'],
  ES: ['Soy humano'],
} as const;
@Component({
  selector: 'captcha-fox',
  templateUrl: './captcha-fox.component.html',
  styleUrls: ['./captcha-fox.component.scss'],
  standalone: true,
  imports: [AppIcon],
})
export class CaptchaFoxComponent {
  @Output() resolved = new EventEmitter<void>();
  @Input() primaryColor = '#1c449b';

  state: 'initial' | 'resolving' | 'resolved' = 'initial';
  constructor(private localesService: I18nService) {}
  resolve() {
    this.state = 'resolving';
    setTimeout(() => {
      this.state = 'resolved';
      setTimeout(() => {
        this.resolved.emit();
      }, 1000);
    }, 2000);
  }
  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
  get style() {
    return `
      --cf-primary-light: ${this.primaryColor};
      --cf-primary: ${this.primaryColor};
      --cf-success-light: #eefff5;
      --cf-success: #158247;
      --cf-error-light: #ffd3d3;
      --cf-error: #c32828;
      --cf-border-radius: 4px;
    
    `;
  }
}
