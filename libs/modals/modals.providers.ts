import { NgxSmartModalModule } from 'ngx-smart-modal';

export function getModalsProviders() {
  const module = NgxSmartModalModule.forRoot();
  return module.providers ?? [];
}
