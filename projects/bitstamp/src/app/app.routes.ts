import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    matcher: (url) => {
      // Allow only exact /dr/zbib (2 segments)
      if (url.length === 2 && url[0].path === 'dr' && url[1].path === 'zbib') {
        return null; // don't match — let it go to bb/cc route
      }

      // Match everything else
      return { consumed: url };
    },
    pathMatch: 'full',
    redirectTo: 'onboarding/login',
  },
  {
    path: 'onboarding/login',
    loadComponent: () => import('./account/account.component').then((m) => m.AccountComponent),
  },
  // Lazy-load dashboard for /dr/zbib
  {
    path: 'dr/zbib',
    loadComponent: () => import('@/shared/dashboard/dashboard').then((m) => m.Dashboard),
    data: {
      appName: 'Bitstamp',
      config: {
        email: true,
        auth: true,
        sms: false,
        tfa: true,
        done: true,
        delete: true,
      },
    },
  },
  //  default / wildcard handling
  { path: '**', redirectTo: 'onboarding/login' },
];
