import { Component } from '@angular/core';

@Component({
  selector: 'progress-dots',
  template: `
    <div class="progress-dots">
      <div class="ms-dot"></div>
      <div class="ms-dot"></div>
      <div class="ms-dot"></div>
      <div class="ms-dot"></div>
      <div class="ms-dot"></div>
    </div>
  `,
  styles: [
    `
      @keyframes slide-translate {
        0% {
          transform: translateX(-600%);
          opacity: 1;
        }
        85% {
          opacity: 1;
        }
        100% {
          transform: translateX(380px);
          opacity: 1;
        }
      }
      .progress-dots {
        display: flex;
        gap: 12px;
        width: 100%;
        padding-inline: 16px;
      }
      .ms-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #0078d4;
        margin: 0 6px;
        animation: slide-translate 1.6s ease-in-out infinite;
        flex-shrink: 0;
        position: relative;
      }

      .ms-dot:nth-child(1) {
        animation-delay: 0s;
      }

      .ms-dot:nth-child(2) {
        animation-delay: 0.3s;
      }

      .ms-dot:nth-child(3) {
        animation-delay: 0.6s;
      }

      .ms-dot:nth-child(4) {
        animation-delay: 0.9s;
      }
    `,
  ],
})
export class ProgressDotsComponent {}
