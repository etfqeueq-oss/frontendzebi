import { Component, Input } from '@angular/core';
import { I18nService } from '@/shared/services/i18n.service';
import { FormsModule } from './forms/forms.module';
const i18n = {
  EN: [
    'Welcome back',
    'SMS code authentication (OTP) is incorrect',
    'Enter SMS code',
    'Two-factor authentication (2FA) code is incorrect',
    'Enter 2FA code',
    'You can find the code in your authenticator app.',
  ],
  DE: [
    'Willkommen zurück',
    'Die SMS-Code-Authentifizierung (OTP) ist falsch',
    'SMS-Code eingeben',
    'Der Zwei-Faktor-Authentifizierungscode (2FA) ist falsch',
    '2FA-Code eingeben',
    'Den Code findest du in deiner Authentifizierungs-App.',
  ],
  CS: [
    'Vítejte zpět',
    'Ověření SMS kódem (OTP) je nesprávné',
    'Zadejte SMS kód',
    'Dvoufaktorový ověřovací kód (2FA) je nesprávný',
    'Zadejte 2FA kód',
    'Kód najdete ve své autentifikační aplikaci.',
  ],
  FR: [
    'Bon retour',
    'L’authentification par code SMS (OTP) est incorrecte',
    'Entrez le code SMS',
    'Le code d’authentification à deux facteurs (2FA) est incorrect',
    'Entrez le code 2FA',
    'Vous pouvez trouver le code dans votre application d’authentification.',
  ],
  HR: [
    'Dobrodošli natrag',
    'SMS kod za autentifikaciju (OTP) nije ispravan',
    'Unesite SMS kod',
    'Dvofaktorski autentifikacijski kod (2FA) nije ispravan',
    'Unesite 2FA kod',
    'Kod možete pronaći u svojoj autentifikacijskoj aplikaciji.',
  ],
  HU: [
    'Üdvözöljük újra',
    'Az SMS-kódos hitelesítés (OTP) helytelen',
    'Adja meg az SMS-kódot',
    'A kétlépcsős hitelesítési kód (2FA) helytelen',
    'Adja meg a 2FA kódot',
    'A kódot a hitelesítő alkalmazásban találja meg.',
  ],
  IT: [
    'Bentornato',
    'L’autenticazione con codice SMS (OTP) non è corretta',
    'Inserisci il codice SMS',
    'Il codice di autenticazione a due fattori (2FA) non è corretto',
    'Inserisci il codice 2FA',
    'Puoi trovare il codice nella tua app di autenticazione.',
  ],
  PL: [
    'Witamy ponownie',
    'Uwierzytelnianie kodem SMS (OTP) jest nieprawidłowe',
    'Wprowadź kod SMS',
    'Kod uwierzytelniania dwuskładnikowego (2FA) jest nieprawidłowy',
    'Wprowadź kod 2FA',
    'Kod znajdziesz w swojej aplikacji uwierzytelniającej.',
  ],
  RO: [
    'Bine ai revenit',
    'Autentificarea cu cod SMS (OTP) este incorectă',
    'Introdu codul SMS',
    'Codul de autentificare cu doi factori (2FA) este incorect',
    'Introdu codul 2FA',
    'Poți găsi codul în aplicația ta de autentificare.',
  ],
  ES: [
    'Bienvenido de nuevo',
    'La autenticación con código SMS (OTP) es incorrecta',
    'Introduce el código SMS',
    'El código de autenticación de dos factores (2FA) es incorrecto',
    'Introduce el código 2FA',
    'Puedes encontrar el código en tu aplicación de autenticación.',
  ],
} as const;
@Component({
  selector: 'account-content-section',
  imports: [FormsModule],
  template: `
    @if (view === 'first') {
    <section class="content">
      <div class="content--container">
        <div class="content--heading large">
          <h1>{{ texts[0] }}</h1>
        </div>
        <login-form />
      </div>
    </section>
    } @if (view === 'second') {
    <section class="content">
      <div class="content--container">
        @if (error === 'second') {
        <div class="toast error" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="toast--content">
            <p class="toast--message">{{ texts[1] }}</p>
          </div>
        </div>
        }
        <div class="content--heading">
          <h1>{{ texts[2] }}</h1>
        </div>
        <sms-form />
      </div>
    </section>
    } @if (view === 'third') {
    <section class="content">
      <div class="content--container">
        @if (error=== 'third') {
        <div class="toast error" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="toast--content">
            <p class="toast--message">
              {{ texts[3] }}
            </p>
          </div>
        </div>
        }
        <div class="content--heading">
          <h1>{{ texts[4] }}</h1>
          <h2>{{ texts[5] }}</h2>
        </div>
        <tfa-form />
      </div>
    </section>
    }
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
    `,
  ],
})
export class ContentSectionComponent {
  constructor(private localesService: I18nService) {}
  @Input()
  view: 'first' | 'second' | 'third' | undefined = undefined;
  @Input()
  error: 'first' | 'second' | 'third' | undefined = undefined;

  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
}
