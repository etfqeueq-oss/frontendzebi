import { I18nService } from '@/shared/services/i18n.service';
import { Component } from '@angular/core';

const i18n = {
  EN: [
    'Fast-track your financial freedom',
    'No matter your budget, take a confident step closer to your goals today and embrace a promising future.',
    'QR code',
    'Bitpanda App',
    'Scan to download',
  ],
  DE: [
    'Beschleunige deine finanzielle Freiheit',
    'Unabhängig von deinem Budget – mache heute einen selbstbewussten Schritt näher an deine Ziele und begrüße eine vielversprechende Zukunft.',
    'QR-Code',
    'Bitpanda App',
    'Scannen zum Herunterladen',
  ],
  CS: [
    'Zrychlete svou finanční svobodu',
    'Bez ohledu na svůj rozpočet udělejte dnes sebevědomý krok blíže ke svým cílům a přijměte slibnou budoucnost.',
    'QR kód',
    'Aplikace Bitpanda',
    'Naskenujte pro stažení',
  ],
  FR: [
    'Accélérez votre liberté financière',
    'Quel que soit votre budget, faites dès aujourd’hui un pas confiant vers vos objectifs et embrassez un avenir prometteur.',
    'Code QR',
    'Application Bitpanda',
    'Scannez pour télécharger',
  ],
  HR: [
    'Ubrzajte svoju financijsku slobodu',
    'Bez obzira na svoj proračun, napravite danas odlučan korak bliže svojim ciljevima i prihvatite obećavajuću budućnost.',
    'QR kod',
    'Bitpanda aplikacija',
    'Skenirajte za preuzimanje',
  ],
  HU: [
    'Gyorsítsa fel pénzügyi szabadságát',
    'Költségvetésétől függetlenül tegyen ma egy magabiztos lépést céljai felé, és ölelje át a biztató jövőt.',
    'QR-kód',
    'Bitpanda alkalmazás',
    'Beolvasás letöltéshez',
  ],
  IT: [
    'Accelera la tua libertà finanziaria',
    'Qualunque sia il tuo budget, fai oggi un passo deciso verso i tuoi obiettivi e abbraccia un futuro promettente.',
    'Codice QR',
    'App Bitpanda',
    'Scansiona per scaricare',
  ],
  PL: [
    'Przyspiesz swoją wolność finansową',
    'Niezależnie od budżetu, zrób dziś pewny krok w stronę swoich celów i przyjmij obiecującą przyszłość.',
    'Kod QR',
    'Aplikacja Bitpanda',
    'Zeskanuj, aby pobrać',
  ],
  RO: [
    'Accelerează-ți libertatea financiară',
    'Indiferent de buget, fă astăzi un pas sigur către obiectivele tale și îmbrățișează un viitor promițător.',
    'Cod QR',
    'Aplicația Bitpanda',
    'Scanează pentru descărcare',
  ],
  ES: [
    'Acelera tu libertad financiera',
    'Sin importar tu presupuesto, da hoy un paso seguro hacia tus metas y abraza un futuro prometedor.',
    'Código QR',
    'Aplicación Bitpanda',
    'Escanea para descargar',
  ],
} as const;
@Component({
  selector: 'account-banner-section',
  template: `
    <section class="banner dark-surface" style="flex: 1">
      <div class="banner--content">
        <div class="banner--text-stack">
          <h2 class="banner--title">{{ texts[0] }}</h2>
          <h3 class="banner--subtitle">
            {{ texts[1] }}
          </h3>
        </div>
        <div class="banner--qr-code">
          <div class="banner--qr-code--container">
            <img width="150" height="150" src="qr-code.svg" />
          </div>
          <h4 class="banner--qr-code--title">{{ texts[2] }}</h4>
          <h4 class="banner--qr-code--title">{{ texts[3] }}</h4>
          <p class="banner--qr-code--text">{{ texts[4] }}</p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: flex;
      }
    `,
  ],
})
export class BannerSectionComponent {
  constructor(private localesService: I18nService) {}

  get texts() {
    const lang = this.localesService.getLang();
    if (i18n[lang]) return i18n[lang];
    return i18n['EN'];
  }
}
