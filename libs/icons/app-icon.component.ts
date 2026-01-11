import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<iconify-icon
    [attr.icon]="icon"
    [attr.mode]="mode"
    [attr.inline]="inline"
    [attr.width]="width"
    [attr.height]="height"
    [attr.flip]="flip"
    [attr.rotate]="rotate"
  ></iconify-icon>`,
})
export class AppIcon {
  @Input() name!: string; // e.g.

  private defaultSystemPrefix = '20-filled';
  @Input() system = false;
  @Input() mode = 'svg';
  @Input() inline = true;
  @Input() width = 20;
  @Input() height = 20;
  @Input() flip = '';
  @Input() rotate = '';
  @Input() family = 'fluent';

  get icon() {
    if (this.system) return `${this.family}:${this.name}-${this.defaultSystemPrefix}`;
    return `${this.family}:${this.name}`;
  }
}
