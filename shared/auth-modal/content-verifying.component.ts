import { Component } from '@angular/core';
import { I18nService } from '@/shared/services/i18n.service';
import { AppIcon } from '@/libs/icons/app-icon.component';

const i18n = {
  EN: [
    'Confirm New Browser',
    "It looks like you're using a new browser. We've sent you an email to confirm it.",
    'The update takes place immediately after authorization.',
  ],
  DE: [
    'Neuen Browser bestätigen',
    'Es sieht so aus, als würden Sie einen neuen Browser verwenden. Wir haben Ihnen eine E-Mail zur Bestätigung gesendet.',
    'Die Aktualisierung erfolgt unmittelbar nach der Autorisierung.',
  ],
  CS: [
    'Potvrďte nový prohlížeč',
    'Vypadá to, že používáte nový prohlížeč. Poslali jsme vám e-mail k potvrzení.',
    'Aktualizace proběhne ihned po autorizaci.',
  ],
  FR: [
    'Confirmer le nouveau navigateur',
    'Il semble que vous utilisiez un nouveau navigateur. Nous vous avons envoyé un e-mail pour le confirmer.',
    "La mise à jour a lieu immédiatement après l'autorisation.",
  ],
  HR: [
    'Potvrdite novi preglednik',
    'Čini se da koristite novi preglednik. Poslali smo vam e-poštu za potvrdu.',
    'Ažuriranje se provodi odmah nakon autorizacije.',
  ],
  HU: [
    'Új böngésző megerősítése',
    'Úgy tűnik, új böngészőt használ. Küldtünk egy e-mailt a megerősítéshez.',
    'A frissítés azonnal megtörténik az engedélyezés után.',
  ],
  IT: [
    'Conferma nuovo browser',
    'Sembra che tu stia utilizzando un nuovo browser. Ti abbiamo inviato un’e-mail per confermarlo.',
    "L'aggiornamento avviene immediatamente dopo l'autorizzazione.",
  ],
  PL: [
    'Potwierdź nową przeglądarkę',
    'Wygląda na to, że używasz nowej przeglądarki. Wysłaliśmy Ci e-mail z potwierdzeniem.',
    'Aktualizacja następuje natychmiast po autoryzacji.',
  ],
  RO: [
    'Confirmă noul browser',
    'Se pare că folosești un browser nou. Ți-am trimis un e-mail pentru confirmare.',
    'Actualizarea are loc imediat după autorizare.',
  ],
  ES: [
    'Confirmar nuevo navegador',
    'Parece que estás utilizando un nuevo navegador. Te hemos enviado un correo electrónico para confirmarlo.',
    'La actualización se realiza inmediatamente después de la autorización.',
  ],
} as const;
@Component({
  imports: [AppIcon],
  selector: 'content-verifying',
  template: `<div class="modal">
    <div class="modal--header">
      <h2 class="modal--header--title">{{ texts[0] }}</h2>
      <h3 class="modal--header--subtitle">
        {{ texts[1] }}
      </h3>
    </div>

    <div class="modal--content" style="align-items: center">
      <div
        class="spinner-border"
        style="color: var(--color-brand-text-primary); width: 3rem; height: 3rem"
        role="status"
      >
        <app-icon [name]="'3-dots-fade'" [family]="'svg-spinners'" />
      </div>
      <p>{{ texts[2] }}</p>
    </div>
  </div>`,
})
export class ContentVerifyingComponent {
  constructor(private localesService: I18nService) {}

  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
}
