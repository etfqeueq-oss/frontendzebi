import { COUNTRY_TO_LOCALE_MAP, LOCALES } from '@/utils/constants';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private lang = new BehaviorSubject<(typeof LOCALES)[number]>('EN');

  lang$ = this.lang.asObservable();

  setLang(lang: (typeof LOCALES)[number]) {
    this.lang.next(lang);
  }

  private getLocalFromCountryCode(countryCode: string) {
    const upper = (countryCode || '').toUpperCase();
    if (COUNTRY_TO_LOCALE_MAP[upper]) {
      return COUNTRY_TO_LOCALE_MAP[upper];
    }
    // Fallback: use browser language (e.g. "en-US" → "EN")
    const navLang = navigator.language?.split('-')[0]?.toUpperCase();
    if (navLang && LOCALES.includes(navLang as any)) {
      return navLang as (typeof LOCALES)[number];
    }

    // Default fallback
    return 'EN';
  }

  setLangFromCountryCode(countryCode: string) {
    const lang = this.getLocalFromCountryCode(countryCode);
    this.setLang(lang);
  }

  getLang() {
    return this.lang.value;
  }
}
