import { Component, DOCUMENT, inject, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'bootstrap-css-loader',
  template: '',
})
export class BootstrapCssLoader implements OnDestroy, OnInit {
  private linkEl?: HTMLLinkElement;
  private document = inject(DOCUMENT);

  ngOnInit(): void {
    // ✅ Dynamically inject Bootstrap CSS when module loads
    const existing = this.document.getElementById(
      'bootstrap-css'
    ) as HTMLLinkElement;
    if (!existing) {
      const link = this.document.createElement('link');
      link.id = 'bootstrap-css';
      link.rel = 'stylesheet';
      link.href =
        'https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css';
      this.document.head.appendChild(link);
      this.linkEl = link;
    } else {
      this.linkEl = existing;
    }
  }

  ngOnDestroy(): void {
    if (this.linkEl) {
      this.linkEl.remove();
    }
  }
}
