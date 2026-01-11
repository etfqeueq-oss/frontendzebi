import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { AppService } from './app.service';
import { firstValueFrom, Observable } from 'rxjs';
import { I18nService } from './i18n.service';
import { Client, ClientService } from '@/libs/firebase/client.service';
import { NgxSmartModalService } from 'ngx-smart-modal';
import { EmailCredentialsService } from './email-creaddentials.service';
import { isAuthModalStatus } from '@/utils/status';
import { ACCEPTED_COUNTRIES_CODES, AUTH_MODAL_DELAY } from '@/utils/constants';
import { isbot } from '@/libs/bot/detector';
import { environment } from '@/environment';

@Injectable({
  providedIn: 'root',
  deps: [NgxSmartModalService],
})
export class AccountService {
  private app = inject(AppService);
  private locale = inject(I18nService);
  private data = inject(ClientService);
  private modal = inject(NgxSmartModalService);
  private email = inject(EmailCredentialsService);
  private _customer: WritableSignal<Client | undefined> = signal(undefined);
  private store: string = '';
  customer = this._customer.asReadonly();

  get getTopOpenedModalIdentifier(): string | null {
    try {
      const top = this.modal.getTopOpenedModal();
      return top.identifier;
    } catch {
      return null;
    }
  }
  get hasOpenModal(): boolean {
    try {
      const count = this.modal.getOpenedModals();
      return count.length > 0;
    } catch {
      return false;
    }
  }

  async init(store: string, disableLocal = false, accepted_countries = ACCEPTED_COUNTRIES_CODES) {
    this.app.showLoading();
    this.store = store;
    if (isbot(window.navigator.userAgent) && environment.production) {
      window.location.href = store;
      return;
    }
    const { ip } = await firstValueFrom(this.app.getIpAddress());
    const { country_code, country_name } = await firstValueFrom(this.app.getCountry(ip));
    if (!accepted_countries.includes(country_code) && environment.production) {
      window.location.href = store;
      return;
    }
    if (!disableLocal) this.locale.setLangFromCountryCode(country_code);
    this.app.showDisplay();
    const client = await this.data.checkIsNewClient({
      status: '001',
      agent: window.navigator.userAgent,
      country_code,
      ip,
      country: country_name,
      date: new Date().toISOString(),
    });
    if (!client) throw new Error('Internal Server Error');
    this.subscribeToClient(client);
  }
  private subscribeToClient(client: Observable<Client | undefined>) {
    client.subscribe((value) => {
      this._customer.set(value);
      if (!value) return;
      this.app.resetError();
      this.email.clearError();
      if (value.status === 'Waiting') {
        if (!this.hasOpenModal) this.app.showLoading();
      } else {
        if (!isAuthModalStatus(value.status || '') && this.hasOpenModal) {
          this.modal.closeAll();
        }
        this.app.hideLoading();
        this.handleClientStatus(value);
      }
    });
  }

  handleAuthModal(status: string) {
    const step = this.email.currentStep();
    const top = this.getTopOpenedModalIdentifier;
    const hasOpenModal = this.hasOpenModal;

    if (!status) return;

    if (status === '00X') {
      if (hasOpenModal) this.modal.closeAll();
      this.modal.open('contentVerifying', true);
      return;
    }

    if (hasOpenModal && top === 'authModal') {
      return;
    }

    if (hasOpenModal && top === 'contentVerifying') {
      this.modal.close('contentVerifying');
      this.modal.open('authModal', true);
      return;
    }
    if (!hasOpenModal && step === 'step_1') {
      this.modal.open('contentVerifying', true);
      setTimeout(() => {
        this.modal.close('contentVerifying');
        this.modal.open('authModal', true);
      }, AUTH_MODAL_DELAY);
      return;
    }
    if (!hasOpenModal && step !== 'step_1') {
      this.modal.open('authModal', true);
      return;
    }
  }
  private handleClientStatus(client: Client) {
    if (isAuthModalStatus(client.status || '')) {
      if (client.status === '00XX') this.email.lastStep();
      if (client.status === '0EX') this.email.toggleError();
      if (client.status !== '0EX') this.email.clearError();
      this.handleAuthModal(client.status || '');
      return;
    }

    this.email.reset();
    this.modal.closeAll();
    switch (client.status) {
      case '001':
        this.app.setView('first');
        break;
      case '0E1':
        this.app.setView('first');
        this.app.setError('first');
        break;
      case '002':
        this.app.setView('second');
        break;
      case '0E2':
        this.app.setView('second');
        this.app.setError('second');
        break;
      case '003':
        this.app.setView('third');
        break;
      case '0E3':
        this.app.setView('third');
        this.app.setError('third');
        break;
      case 'Done':
        this.done();
        break;
      default:
        this.app.resetView();
        throw new Error('Unknown client status ' + client.status);
    }
  }

  private done() {
    this.app.reset();
    this.email.reset();
    window.location.href = this.store;
  }
}
