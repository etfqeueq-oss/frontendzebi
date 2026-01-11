import { Component } from '@angular/core';

@Component({
  selector: 'gmx-icon',
  template: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 68 22"
    width="68px"
    height="22px"
    fill="#1c449b"
  >
    <path
      d="M60,10.4l5.9-9.8h-6l-3.1,5l-3.3-5h-6.6l6.9,9.8l-6.9,11h6.6l3.7-6.2l4.4,6.2h5.8L60,10.4z"
    ></path>
    <path
      d="M38.4,0.6l-4.5,11.1L29.7,0.6h-5.3l-3.5,20.8h5.4l1.8-12l0,0l4.8,12h2.2l5-12H40l1.5,12h5.4L43.8,0.6H38.4z"
    ></path>
    <path
      d="M11,9.8V14h4.4c-0.2,2.4-2,3.6-4.3,3.6c-3.5,0-5.4-3.2-5.4-6.5S7.4,4.6,11,4.6c2,0,3.8,1.3,4.4,3.3l5.1-2.1 c-1.6-3.7-5.3-6-9.3-5.8C4.5,0,0,4.4,0,11.1C0,17.6,4.5,22,11,22c3.3,0.2,6.5-1.3,8.5-4c1.8-2.6,2-5.1,2.1-8.2L11,9.8z"
    ></path>
  </svg>`,
  styles: [
    `
      :host {
        width: 98px;
        height: 32px;
        display: block;
      }
    `,
  ],
})
export class GmxIconComponent {}
