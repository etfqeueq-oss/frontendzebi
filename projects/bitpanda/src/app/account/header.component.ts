import { AppIcon } from '@/libs/icons/app-icon.component';
import { I18nService } from '@/shared/services/i18n.service';
import { LOCALES } from '@/utils/constants';
import { Component } from '@angular/core';

const i18n = {
  EN: ['Help'],
  DE: ['Hilfe'],
  CS: ['Nápověda'],
  FR: ['Aide'],
  HR: ['Pomoć'],
  HU: ['Súgó'],
  IT: ['Aiuto'],
  PL: ['Pomoc'],
  RO: ['Ajutor'],
  ES: ['Ayuda'],
} as const;

@Component({
  selector: 'account-header',
  template: `<header class="header">
    <div class="header--container">
      <div class="header--left">
        <picture>
          <!-- User prefers light mode: -->
          <source srcset="logo/logo-light-mode.svg" media="(prefers-color-scheme: light)" />

          <!-- User prefers dark mode: -->
          <source srcset="logo/logo-dark-mode.svg" media="(prefers-color-scheme: dark)" />

          <!-- User has no color preference: -->
          <img src="logo/logo-light-mode.svg" />
        </picture>
      </div>
      <div class="header--right">
        <nav class="header--navigation">
          <a href="#">{{ texts[0] }}</a>
          <label class="header--language-selector">
            <select name="value" class="header--language-selector" (change)="changeLang($event)">
              @for (l of locales; track l) {
              <option [value]="l" [selected]="currentLocale === l">
                {{ l }}
              </option>
              }
            </select>
            <app-icon [name]="'chevron-down'" [system]="true" class="hydrated" />
          </label>
        </nav>
      </div>
    </div>
  </header>`,
  styles: [
    `
      @media (min-width: 1200px) {
        :host {
          position: fixed;
          z-index: 99;
          right: 0;
          left: 0;
        }
      }
    `,
  ],
  imports: [AppIcon],
})
export class HeaderComponent {
  constructor(private localesService: I18nService) {}

  get currentLocale() {
    return this.localesService.getLang();
  }
  changeLang(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedLang = selectElement.value;
    this.localesService.setLang(selectedLang as (typeof LOCALES)[number]);
  }

  get locales() {
    return LOCALES;
  }
  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
}
