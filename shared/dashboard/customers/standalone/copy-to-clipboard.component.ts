import { Component, Input } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { AppIcon } from '@/libs/icons/app-icon.component';
@Component({
  selector: 'copy-to-clipboard',
  imports: [AppIcon],
  template: `
    <div class="input-group">
      <span class="input-group-text">
        <ng-content select="[prepend]"></ng-content>
      </span>

      <input type="text" class="form-control" [value]="text" readonly />
      <button class="btn btn-outline-secondary" (click)="copy()">
        <app-icon [system]="true" [name]="'copy'" />
      </button>
    </div>
  `,
})
export class CopyToClipboardComponent {
  @Input() text!: string;

  copy() {
    this.clipboard.copy(this.text);
  }

  constructor(private clipboard: Clipboard) {}
}
