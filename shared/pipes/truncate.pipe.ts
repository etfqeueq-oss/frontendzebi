import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'truncate',
    standalone: false
})
export class TruncatePipe implements PipeTransform {

  transform(value?: string): string {
    if(!value) {
      return '';
    }
    if (value.length > 18) {
      return value.substring(0, 15) + '...';
    }
    return value;
  }

}
