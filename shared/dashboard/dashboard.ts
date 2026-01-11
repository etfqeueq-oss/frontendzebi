import { Component, inject, Input, signal } from '@angular/core';
import { BootstrapCssLoader } from './bootstrap-css-loader';
import { HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';
import { LoginComponent } from './login.component';
import { CustomersComponent } from './customers/customers.component';
import { buildFunctionUrl } from '@/utils/url';

@Component({
  selector: 'app-dashboard',
  imports: [BootstrapCssLoader, LoginComponent, CustomersComponent],
  template: `
    <bootstrap-css-loader />
    @if (isLoggedin() ) {
    <main class="container-fluid">
      <customers-table />
    </main>
    }@else{
    <login-card (submitPassword)="authenticate($event)" [loading]="loading()" />
    }
  `,
  styles: ``,
})
export class Dashboard {
  private http = inject(HttpClient);
  isLoggedin = signal(false);
  loading = signal(false);

  authenticate(password: string) {
    this.loading.set(true);
    this.http
      .post(buildFunctionUrl('app-login'), { password })
      .pipe(
        tap(() => this.isLoggedin.set(true)),
        catchError(() => {
          this.isLoggedin.set(false);
          return of(null);
        }),
        tap(() => this.loading.set(false))
      )
      .subscribe();
  }
}
