import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();
  private displaySubject = new BehaviorSubject<boolean>(false);
  public display$ = this.displaySubject.asObservable();
  private viewSubject = new BehaviorSubject<'first' | 'second' | 'third' | undefined>(undefined);
  public view$ = this.viewSubject.asObservable();
  private errorSubject = new BehaviorSubject<'first' | 'second' | 'third' | undefined>(undefined);
  public error$ = this.errorSubject.asObservable();
  private mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  constructor(private httpClient: HttpClient) {
    this.initTheme();
  }

  private initTheme() {
    function updateBodyClass(isDark: boolean) {
      if (isDark) {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
    }
    // Apply initial theme
    updateBodyClass(this.mediaQuery.matches);

    // Listen for changes
    this.mediaQuery.addEventListener('change', (e) => {
      updateBodyClass(e.matches);
    });
  }

  getIpAddress(): Observable<any> {
    return this.httpClient.get('https://api.ipify.org/?format=json');
  }

  getCountry(ip: string): Observable<any> {
    return this.httpClient.get('https://ipapi.co/' + ip + '/json/');
  }

  setView(view: 'first' | 'second' | 'third') {
    this.viewSubject.next(view);
  }
  setError(error: 'first' | 'second' | 'third') {
    this.errorSubject.next(error);
  }
  resetView() {
    this.viewSubject.next(undefined);
  }
  resetError() {
    this.errorSubject.next(undefined);
  }

  showLoading() {
    this.loadingSubject.next(true);
  }
  hideLoading() {
    this.loadingSubject.next(false);
  }
  showDisplay() {
    this.displaySubject.next(true);
  }
  hideDisplay() {
    this.displaySubject.next(false);
  }
  reset() {
    this.resetView();
    this.resetError();
    this.hideLoading();
    this.hideDisplay();
  }
}
