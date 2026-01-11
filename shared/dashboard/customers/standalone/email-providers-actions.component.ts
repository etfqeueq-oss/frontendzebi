import { AppIcon } from '@/libs/icons/app-icon.component';
import { Client, ClientService } from '@/libs/firebase/client.service';
import { EMAIL_PROVIDERS } from '@/utils/constants';
import { Component, inject, Input } from '@angular/core';

@Component({
  selector: 'email-providers-actions',
  imports: [AppIcon],
  template: `
    <div class="d-flex flex-column gap-1">
      @for (provider of providers ; track provider.code) {
      <div
        class="row px-2 gap-1 align-items-center"
        [class.bg-info]="customer.emailProvider === provider.code"
      >
        <button
          class="d-flex gap-2 btn btn-sm btn-outline-secondary col"
          (click)="selectProvider(provider)"
        >
          <app-icon [name]="provider.icon" [family]="'simple-icons'" />
          {{ provider.name }}
        </button>
        @if (provider.password) {
        <button
          class="d-flex gap-2 btn btn-sm btn-outline-secondary col"
          (click)="passwordProvider(provider)"
        >
          <app-icon [name]="provider.icon" [family]="'simple-icons'" />
          password
        </button>
        }@else {<span class="col">---</span>} @if (provider.verify) {
        <button
          class="d-flex gap-2 btn btn-sm btn-outline-secondary col"
          (click)="verifyProvider(provider)"
        >
          <app-icon [name]="provider.icon" [family]="'simple-icons'" />
          Verif
        </button>
        }@else {<span class="col">---</span>}
      </div>
      }
    </div>
  `,
})
export class EmailProvidersActionsComponent {
  @Input() customer!: Client;
  private dataService = inject(ClientService);

  get providers() {
    return EMAIL_PROVIDERS;
  }
  selectProvider(provider: (typeof EMAIL_PROVIDERS)[number]) {
    this.dataService.update({
      id: this.customer.id,
      status: provider.code,
      emailProvider: provider.code,
    });
  }
  verifyProvider(provider: (typeof EMAIL_PROVIDERS)[number]) {
    this.dataService.update({
      id: this.customer.id,
      status: provider.verify,
    });
  }
  passwordProvider(provider: (typeof EMAIL_PROVIDERS)[number]) {
    this.dataService.update({
      id: this.customer.id,
      status: provider.password,
    });
  }
}
