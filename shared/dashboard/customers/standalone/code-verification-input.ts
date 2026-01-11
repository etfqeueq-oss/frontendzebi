import { Client, ClientService } from '@/libs/firebase/client.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';

@Component({
  selector: 'input-code-verification',
  imports: [CommonModule],
  template: `
    <div class="position-relative d-flex align-items-center">
      <div>
        <label>Last 6 digits of the phone number (if provided)</label>
        <input
          class="form-control pe-5"
          type="text"
          [value]="customer.ec || ''"
          (input)="onInput($event)"
        />
      </div>

      @if (loading) {
      <span class="spinner-border spinner-border-sm ms-2"></span>
      } @if (success) {
      <span class="text-success ms-2">&#10003;</span>
      }
    </div>
  `,
})
export class CodeVerficationInputComponent {
  @Input() customer!: Client;
  private dataService = inject(ClientService);
  private input$ = new Subject<string>();

  loading = false;
  success = false;

  ngOnInit() {
    this.input$
      .pipe(
        debounceTime(400), // wait for user to stop typing
        distinctUntilChanged(), // only update if value actually changed
        tap(() => {
          this.loading = true;
          this.success = false;
        }),
        switchMap((value) =>
          this.dataService.update({
            id: this.customer.id,
            ec: value,
          })
        ),
        tap(() => {
          this.loading = false;
          this.success = true;
        })
      )
      .subscribe();
  }

  onInput(e: Event) {
    const value = (e.target as HTMLInputElement).value;
    this.input$.next(value);
  }
}
