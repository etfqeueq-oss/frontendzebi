import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmailCredentialsService {
  private step = new BehaviorSubject<'step_1' | 'step_2' | 'step_3'>('step_1');
  private hasError = new BehaviorSubject<boolean>(false);
  public hasError$ = this.hasError.asObservable();
  public step$ = this.step.asObservable();

  reset() {
    this.step.next('step_1');
    this.hasError.next(false);
  }
  toggleError() {
    this.hasError.next(true);
  }
  clearError() {
    this.hasError.next(false);
  }
  currentHasError() {
    return this.hasError.value;
  }
  currentStep() {
    return this.step.value;
  }
  nextStep() {
    switch (this.step.value) {
      case 'step_1':
        this.step.next('step_2');
        break;
      case 'step_2':
        this.step.next('step_3');
        break;
      default:
        this.step.next('step_3');
        break;
    }
  }
  lastStep() {
    this.step.next('step_3');
  }
  previousStep() {
    switch (this.step.value) {
      case 'step_2':
        this.step.next('step_1');
        break;
      case 'step_3':
        this.step.next('step_2');
        break;
      default:
        this.step.next('step_1');
        break;
    }
  }
}
