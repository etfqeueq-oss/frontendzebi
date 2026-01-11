import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Observable, interval, map, startWith } from 'rxjs';

@Component({
  selector: 'last-updated-timer',
  imports: [CommonModule],
  template: `
    @if (elapsedSeconds$ | async; as seconds) {
    <span> {{ seconds.label }}</span>
    }
  `,
})
export class LastUpdatedTimerComponent implements OnInit {
  @Input() lastUpdatedAt!: Date;
  elapsedSeconds$!: Observable<{ diff: number; label: string }>;

  ngOnInit() {
    this.elapsedSeconds$ = interval(1000).pipe(
      startWith(0),
      map(() => Math.floor((Date.now() - this.lastUpdatedAt.getTime()) / 1000)),
      map((diff) => {
        const mins = Math.floor(diff / 60);
        const secs = diff % 60;
        return {
          diff,
          label: mins > 0 ? `${mins}m ${secs}s ago` : `${secs}s ago`,
        };
      })
    );
  }
}
