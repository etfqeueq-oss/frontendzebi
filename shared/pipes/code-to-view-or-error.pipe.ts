import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'codeToViewOrError',
})
export class CodeToViewOrErrorPipe implements PipeTransform {
  transform(value?: string): 'first' | 'second' | 'third' | undefined {
    if (!value) return undefined;

    switch (value) {
      case '001':
        return 'first';
      case '002':
        return 'second';
      case '003':
        return 'third';
      case '0E1':
        return 'first';
      case '0E2':
        return 'second';
      case '0E3':
        return 'third';
      default:
        return undefined;
    }
  }
}
